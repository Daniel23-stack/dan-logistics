using Inventory.Application.DTOs;
using Inventory.Application.Mappings;
using Inventory.Domain.Interfaces;
using MediatR;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Products.GetProducts;

public class GetProductsHandler : IRequestHandler<GetProductsQuery, PaginatedList<ProductDto>>
{
    private readonly IProductRepository _productRepository;

    public GetProductsHandler(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<PaginatedList<ProductDto>> Handle(GetProductsQuery request, CancellationToken cancellationToken)
    {
        IEnumerable<Inventory.Domain.Entities.Product> products;
        long totalCount;

        if (!string.IsNullOrWhiteSpace(request.Search))
        {
            products = await _productRepository.SearchAsync(request.Search, cancellationToken);
            totalCount = products.Count();
        }
        else
        {
            products = await _productRepository.GetAllAsync(request.Page, request.PageSize, cancellationToken);
            totalCount = await _productRepository.GetTotalCountAsync(cancellationToken);
        }

        var productDtos = products.Select(p => p.ToDto()).ToList();

        return new PaginatedList<ProductDto>(productDtos, (int)totalCount, request.Page, request.PageSize);
    }
}

