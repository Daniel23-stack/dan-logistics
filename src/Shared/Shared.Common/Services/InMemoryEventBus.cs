using System.Collections.Concurrent;
using Shared.Contracts.Interfaces;

namespace Shared.Common.Services;

public class InMemoryEventBus : IEventBus
{
    private readonly ConcurrentDictionary<Type, List<Delegate>> _handlers = new();

    public Task PublishAsync<T>(T @event, CancellationToken cancellationToken = default) where T : class
    {
        var eventType = typeof(T);
        if (_handlers.TryGetValue(eventType, out var handlers))
        {
            foreach (var handler in handlers)
            {
                if (handler is Func<T, Task> typedHandler)
                {
                    _ = typedHandler(@event);
                }
            }
        }
        return Task.CompletedTask;
    }

    public Task SubscribeAsync<T>(Func<T, Task> handler, CancellationToken cancellationToken = default) where T : class
    {
        var eventType = typeof(T);
        _handlers.AddOrUpdate(
            eventType,
            new List<Delegate> { handler },
            (_, existing) =>
            {
                existing.Add(handler);
                return existing;
            });
        return Task.CompletedTask;
    }
}

