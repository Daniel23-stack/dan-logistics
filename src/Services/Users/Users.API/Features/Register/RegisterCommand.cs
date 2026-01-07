using MediatR;
using Shared.Common.Behaviors;
using Users.Application.DTOs;

namespace Users.API.Features.Register;

public record RegisterCommand(
    string Email,
    string Password,
    string FirstName,
    string LastName,
    string PhoneNumber
) : IRequest<Result<AuthResponseDto>>;

