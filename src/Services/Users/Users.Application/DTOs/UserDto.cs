using Users.Domain.Entities;

namespace Users.Application.DTOs;

public record UserDto(
    Guid Id,
    string Email,
    string FirstName,
    string LastName,
    string PhoneNumber,
    UserRole Role,
    bool IsActive,
    DateTime CreatedAt,
    DateTime? LastLoginAt
);

public record RegisterUserDto(
    string Email,
    string Password,
    string FirstName,
    string LastName,
    string PhoneNumber
);

public record LoginDto(
    string Email,
    string Password
);

public record UpdateUserDto(
    string? FirstName,
    string? LastName,
    string? PhoneNumber
);

public record ChangePasswordDto(
    string CurrentPassword,
    string NewPassword
);

public record AuthResponseDto(
    string AccessToken,
    string RefreshToken,
    DateTime ExpiresAt,
    UserDto User
);

public record RefreshTokenDto(
    string AccessToken,
    string RefreshToken
);

