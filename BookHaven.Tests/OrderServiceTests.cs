using AutoMapper;
using BookHaven.API;
using BookHaven.API.Mapping;
using BookHaven.API.Models;
using BookHaven.API.Repository.IRepository;
using BookHaven.API.Services;
using BookHaven.API.Services.IServices;
using BookHaven.Utility;
using Microsoft.Extensions.Logging.Abstractions;
using Moq;

namespace BookHaven.Tests.Services;

public class OrderServiceTests
{
    private readonly Mock<IUnitOfWork> _uow = new();
    private readonly Mock<IOrderRepository> _orders = new();
    private readonly Mock<IPaymentService> _payments = new();
    private readonly OrderService _sut;

    public OrderServiceTests()
    {
        _uow.Setup(u => u.Orders).Returns(_orders.Object);

        var mapper = new MapperConfiguration(
            c => c.AddProfile<MappingConfig>(), NullLoggerFactory.Instance).CreateMapper();

        _sut = new OrderService(_uow.Object, mapper, _payments.Object);
    }

    private void GivenOrder(OrderHeader order) =>
        _orders.Setup(r => r.GetOrderByIdAsync(order.Id, It.IsAny<bool>(), It.IsAny<CancellationToken>()))
               .ReturnsAsync(order);

    private static OrderHeader NewOrder(SD.OrderStatus status, SD.PaymentStatus payment) => new()
    {
        Id = 1,
        UserId = "user-1",
        OrderStatus = status,
        PaymentStatus = payment
    };

    // 1. Failure path: unpaid orders can't be processed
    [Fact]
    public async Task Process_returns_Conflict_when_order_is_unpaid()
    {
        var order = NewOrder(SD.OrderStatus.Pending, SD.PaymentStatus.Pending);
        GivenOrder(order);

        var result = await _sut.ProcessOrderAsync(order.Id);

        Assert.False(result.IsSuccess);
        Assert.Equal(ServiceErrorType.Conflict, result.ErrorType);
        Assert.Equal(SD.OrderStatus.Pending, order.OrderStatus);   // unchanged
    }

    // 2. Theory: one test, many invalid states, and nothing is saved
    [Theory]
    [InlineData(SD.OrderStatus.Processing)]
    [InlineData(SD.OrderStatus.Shipped)]
    [InlineData(SD.OrderStatus.Delivered)]
    [InlineData(SD.OrderStatus.Cancelled)]
    public async Task Process_returns_Conflict_when_order_is_not_pending(SD.OrderStatus status)
    {
        var order = NewOrder(status, SD.PaymentStatus.Paid);
        GivenOrder(order);

        var result = await _sut.ProcessOrderAsync(order.Id);

        Assert.Equal(ServiceErrorType.Conflict, result.ErrorType);
        _uow.Verify(u => u.SaveAsync(It.IsAny<CancellationToken>()), Times.Never);
    }

    // 3. Happy path: state changes and exactly one save
    [Fact]
    public async Task Process_moves_paid_pending_order_to_Processing_and_saves_once()
    {
        var order = NewOrder(SD.OrderStatus.Pending, SD.PaymentStatus.Paid);
        GivenOrder(order);

        var result = await _sut.ProcessOrderAsync(order.Id);

        Assert.True(result.IsSuccess);
        Assert.Equal(SD.OrderStatus.Processing, order.OrderStatus);
        _uow.Verify(u => u.SaveAsync(It.IsAny<CancellationToken>()), Times.Once);
    }

    // 4. Mocked dependency fails: the order must NOT be cancelled
    [Fact]
    public async Task AdminCancel_returns_Conflict_and_keeps_status_when_refund_fails()
    {
        var order = NewOrder(SD.OrderStatus.Processing, SD.PaymentStatus.Paid);
        GivenOrder(order);
        _payments.Setup(p => p.RefundAsync(order, It.IsAny<CancellationToken>()))
                 .ThrowsAsync(new InvalidOperationException("boom"));

        var result = await _sut.AdminCancelOrderAsync(order.Id);

        Assert.Equal(ServiceErrorType.Conflict, result.ErrorType);
        Assert.Equal(SD.OrderStatus.Processing, order.OrderStatus);
    }
}