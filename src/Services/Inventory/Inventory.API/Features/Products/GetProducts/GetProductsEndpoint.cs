using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Products.GetProducts;

public static class GetProductsEndpoint
{
    public static void MapGetProductsEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/products", [Authorize] async (int? page, int? pageSize, string? search, IMediator mediator) =>
        {
            var result = await mediator.Send(new GetProductsQuery(page ?? 1, pageSize ?? 10, search));
            return Results.Ok(ApiResponse<object>.SuccessResponse(result));
        })
        .WithName("GetProducts")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);
    }
}

