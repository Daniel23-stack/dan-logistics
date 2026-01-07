using Inventory.Application.DTOs;
using Inventory.Application.Mappings;
using Inventory.Domain.Interfaces;
using MediatR;
using Shared.Common.Behaviors;

namespace Inventory.API.Features.Products.CreateProduct;

public class CreateProductHandler : IRequestHandler<CreateProductCommand, Result<ProductDto>>
{
    private readonly IProductRepository _productRepository;
    private readonly ILogger<CreateProductHandler> _logger;

    public CreateProductHandler(IProductRepository productRepository, ILogger<CreateProductHandler> logger)
    {
        _productRepository = productRepository;
        _logger = logger;
    }

    public async Task<Result<ProductDto>> Handle(CreateProductCommand request, CancellationToken cancellationToken)
    {
        // Check if SKU already exists
        var existingProduct = await _productRepository.GetBySkuAsync(request.Sku, cancellationToken);
        if (existingProduct != null)
        {
            return Result.Failure<ProductDto>("Product with this SKU already exists");
        }

        var createDto = new CreateProductDto(
            request.Name,
            request.Description,
            request.Sku,
            request.Category,
            request.Price,
            request.Weight,
            request.WeightUnit,
            request.Dimensions,
            request.Attributes
        );

        var product = createDto.ToEntity();
        await _productRepository.AddAsync(product, cancellationToken);

        _logger.LogInformation("Product created: {ProductId}, SKU: {Sku}", product.Id, product.Sku);

        return Result.Success(product.ToDto());
    }
}

