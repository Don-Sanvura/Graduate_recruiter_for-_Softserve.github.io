using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using LevelUp.Infrastructure.Options;
using Microsoft.Extensions.Options;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> that stores every <typeparamref name="T"/> in a JSON file at
/// <c>{JsonDataDirectory}/{TypeName}s.json</c> (for example <c>App_Data/Graduates.json</c>).
/// </summary>
public class JsonFileRepository<T> : IRepository<T> where T : class, IEntity
{
    private readonly string _filePath;

    public JsonFileRepository(IOptions<DatabaseOptions> options)
    {
        var directory = Path.GetFullPath(options.Value.JsonDataDirectory);
        _filePath = Path.Combine(directory, $"{typeof(T).Name}s.json");
    }

    private static readonly SemaphoreSlim FileLock = new(1, 1);

    public async Task<IReadOnlyList<T>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try { return await ReadAsync(cancellationToken); }
        finally { FileLock.Release(); }
    }

    public async Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var entities = await GetAllAsync(cancellationToken);
        return entities.FirstOrDefault(entity => entity.Id == id);
    }

    public async Task<T> AddAsync(T entity, CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var entities = await ReadAsync(cancellationToken);
            var list = entities.ToList();
            list.Add(entity);
            await WriteAsync(list, cancellationToken);
            return entity;
        }
        finally { FileLock.Release(); }
    }

    public async Task<T?> UpdateAsync(T entity, CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var entities = await ReadAsync(cancellationToken);
            var list = entities.ToList();
            var index = list.FindIndex(item => item.Id == entity.Id);
            if (index < 0) return null;
            list[index] = entity;
            await WriteAsync(list, cancellationToken);
            return entity;
        }
        finally { FileLock.Release(); }
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var entities = await ReadAsync(cancellationToken);
            var list = entities.ToList();
            var index = list.FindIndex(item => item.Id == id);
            if (index < 0) return false;
            list.RemoveAt(index);
            await WriteAsync(list, cancellationToken);
            return true;
        }
        finally { FileLock.Release(); }
    }

    private async Task<List<T>> ReadAsync(CancellationToken cancellationToken)
    {
        if (!File.Exists(_filePath)) return [];
        await using var stream = File.OpenRead(_filePath);
        var entities = await System.Text.Json.JsonSerializer.DeserializeAsync<List<T>>(stream, cancellationToken: cancellationToken);
        return entities ?? [];
    }

    private async Task WriteAsync(List<T> entities, CancellationToken cancellationToken)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);
        await using var stream = File.Create(_filePath);
        await System.Text.Json.JsonSerializer.SerializeAsync(stream, entities, cancellationToken: cancellationToken);
    }
}
