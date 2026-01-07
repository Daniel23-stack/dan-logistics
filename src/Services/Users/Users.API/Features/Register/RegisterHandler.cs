using MediatR;
using Shared.Common.Behaviors;
using Users.Application.DTOs;
using Users.Application.Interfaces;
using Users.Application.Mappings;
using Users.Domain.Interfaces;

namespace Users.API.Features.Register;

public class RegisterHandler : IRequestHandler<RegisterCommand, Result<AuthResponseDto>>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;
    private readonly ILogger<RegisterHandler> _logger;

    public RegisterHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService,
        ILogger<RegisterHandler> logger)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
        _logger = logger;
    }

    public async Task<Result<AuthResponseDto>> Handle(RegisterCommand request, CancellationToken cancellationToken)
    {
        // Check if user already exists
        if (await _userRepository.ExistsAsync(request.Email, cancellationToken))
        {
            _logger.LogWarning("Registration attempt with existing email: {Email}", request.Email);
            return Result.Failure<AuthResponseDto>("User with this email already exists");
        }

        // Hash password
        var passwordHash = _passwordHasher.HashPassword(request.Password);

        // Create user
        var registerDto = new RegisterUserDto(
            request.Email,
            request.Password,
            request.FirstName,
            request.LastName,
            request.PhoneNumber
        );

        var user = registerDto.ToEntity(passwordHash);

        // Generate tokens
        var accessToken = _tokenService.GenerateAccessToken(user);
        var refreshToken = _tokenService.GenerateRefreshToken();
        
        user.RefreshToken = refreshToken;
        user.RefreshTokenExpiryTime = DateTime.UtcNow.AddDays(7);

        // Save user
        await _userRepository.AddAsync(user, cancellationToken);

        _logger.LogInformation("User registered successfully: {UserId}", user.Id);

        var response = new AuthResponseDto(
            accessToken,
            refreshToken,
            _tokenService.GetAccessTokenExpiry(),
            user.ToDto()
        );

        return Result.Success(response);
    }
}

