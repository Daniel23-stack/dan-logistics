using Inventory.Application.DTOs;
using MediatR;
using Shared.Common.Behaviors;

namespace Inventory.API.Features.Products.CreateProduct;

public record CreateProductCommand(
    string Name,
    string Description,
    string Sku,
    string Category,
    decimal Price,
    decimal Weight,
    string WeightUnit,
    DimensionsDto? Dimensions,
    Dictionary<string, string>? Attributes
) : IRequest<Result<ProductDto>>;

