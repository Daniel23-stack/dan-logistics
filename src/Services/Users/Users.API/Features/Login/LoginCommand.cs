using MediatR;
using Shared.Common.Behaviors;
using Users.Application.DTOs;

namespace Users.API.Features.Login;

public record LoginCommand(string Email, string Password) : IRequest<Result<AuthResponseDto>>;

