using MediatR;
using Shared.Contracts.DTOs;

namespace Users.API.Features.Login;

public static class LoginEndpoint
{
    public static void MapLoginEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/login", async (LoginCommand command, IMediator mediator) =>
        {
            var result = await mediator.Send(command);

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!, "Login successful"));
        })
        .WithName("Login")
        .WithOpenApi()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

