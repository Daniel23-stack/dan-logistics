namespace Shared.Common.Behaviors;

public class Result
{
    public bool IsSuccess { get; }
    public bool IsFailure => !IsSuccess;
    public string Error { get; }
    public List<string> Errors { get; }

    protected Result(bool isSuccess, string error)
    {
        IsSuccess = isSuccess;
        Error = error;
        Errors = string.IsNullOrEmpty(error) ? new List<string>() : new List<string> { error };
    }

    protected Result(bool isSuccess, List<string> errors)
    {
        IsSuccess = isSuccess;
        Errors = errors;
        Error = errors.FirstOrDefault() ?? string.Empty;
    }

    public static Result Success() => new(true, string.Empty);
    public static Result Failure(string error) => new(false, error);
    public static Result Failure(List<string> errors) => new(false, errors);
    public static Result<T> Success<T>(T value) => new(value, true, string.Empty);
    public static Result<T> Failure<T>(string error) => new(default, false, error);
    public static Result<T> Failure<T>(List<string> errors) => new(default, false, errors);
}

public class Result<T> : Result
{
    public T? Value { get; }

    protected internal Result(T? value, bool isSuccess, string error) : base(isSuccess, error)
    {
        Value = value;
    }

    protected internal Result(T? value, bool isSuccess, List<string> errors) : base(isSuccess, errors)
    {
        Value = value;
    }

    public static implicit operator Result<T>(T value) => Success(value);
}

