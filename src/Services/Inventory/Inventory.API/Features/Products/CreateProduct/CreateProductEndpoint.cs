using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Products.CreateProduct;

public static class CreateProductEndpoint
{
    public static void MapCreateProductEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/products", [Authorize] async (CreateProductCommand command, IMediator mediator) =>
        {
            var result = await mediator.Send(command);

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Created($"/api/products/{result.Value!.Id}",
                ApiResponse<object>.SuccessResponse(result.Value!, "Product created successfully"));
        })
        .WithName("CreateProduct")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

