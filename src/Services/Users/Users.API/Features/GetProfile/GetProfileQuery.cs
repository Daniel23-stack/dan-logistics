using MediatR;
using Shared.Common.Behaviors;
using Users.Application.DTOs;

namespace Users.API.Features.GetProfile;

public record GetProfileQuery(Guid UserId) : IRequest<Result<UserDto>>;

