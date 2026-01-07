using MediatR;
using Shared.Common.Behaviors;
using Users.Application.DTOs;
using Users.Application.Mappings;
using Users.Domain.Interfaces;

namespace Users.API.Features.GetProfile;

public class GetProfileHandler : IRequestHandler<GetProfileQuery, Result<UserDto>>
{
    private readonly IUserRepository _userRepository;
    private readonly ILogger<GetProfileHandler> _logger;

    public GetProfileHandler(IUserRepository userRepository, ILogger<GetProfileHandler> logger)
    {
        _userRepository = userRepository;
        _logger = logger;
    }

    public async Task<Result<UserDto>> Handle(GetProfileQuery request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByIdAsync(request.UserId, cancellationToken);

        if (user == null)
        {
            _logger.LogWarning("Profile not found for user: {UserId}", request.UserId);
            return Result.Failure<UserDto>("User not found");
        }

        return Result.Success(user.ToDto());
    }
}

