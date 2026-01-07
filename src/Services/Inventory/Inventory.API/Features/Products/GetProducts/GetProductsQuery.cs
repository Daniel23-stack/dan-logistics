using Inventory.Application.DTOs;
using MediatR;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Products.GetProducts;

public record GetProductsQuery(int Page = 1, int PageSize = 10, string? Search = null) : IRequest<PaginatedList<ProductDto>>;

