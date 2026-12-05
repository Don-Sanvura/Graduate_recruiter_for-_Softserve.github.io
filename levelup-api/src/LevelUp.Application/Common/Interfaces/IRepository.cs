using LevelUp.Domain.Common;

namespace LevelUp.Application.Common.Interfaces;

/// <summary>
/// Generic data access abstraction. The Application layer depends only on this interface;
/// the Infrastructure layer decides where the data actually lives
/// (EF Core In-Memory, SQL Server or a JSON file — see <c>Database:Provider</c> in appsettings).
/// </summary>
public interface IRepository<T> where T : class, IEntity
{
    Task<IReadOnlyList<T>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<T> AddAsync(T entity, CancellationToken cancellationToken = default);
    Task<T?> UpdateAsync(T entity, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
