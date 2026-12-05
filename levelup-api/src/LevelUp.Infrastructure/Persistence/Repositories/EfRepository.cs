using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using Microsoft.EntityFrameworkCore;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> backed by EF Core. Used for both the In-Memory and SQL Server providers.
/// </summary>
public class EfRepository<T>(LevelUpDbContext context) : IRepository<T> where T : class, IEntity
{
    private readonly LevelUpDbContext _context = context;
    private readonly DbSet<T> _set = context.Set<T>();
    private readonly string _keyPropertyName = GetKeyPropertyName(context);

    public async Task<IReadOnlyList<T>> GetAllAsync(CancellationToken cancellationToken = default)
        => await _set.AsNoTracking().ToListAsync(cancellationToken);

    public async Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
        => await _set.FirstOrDefaultAsync(entity => EF.Property<Guid>(entity, _keyPropertyName) == id, cancellationToken);

    public async Task<T> AddAsync(T entity, CancellationToken cancellationToken = default)
    {
        await _set.AddAsync(entity, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
        return entity;
    }

    public async Task<T?> UpdateAsync(T entity, CancellationToken cancellationToken = default)
    {
        _set.Update(entity);
        await _context.SaveChangesAsync(cancellationToken);
        return entity;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await _set.FirstOrDefaultAsync(item => EF.Property<Guid>(item, _keyPropertyName) == id, cancellationToken);
        if (entity is null) return false;
        _set.Remove(entity);
        await _context.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static string GetKeyPropertyName(LevelUpDbContext dbContext)
    {
        var primaryKey = dbContext.Model.FindEntityType(typeof(T))?.FindPrimaryKey();
        if (primaryKey is null || primaryKey.Properties.Count != 1 || primaryKey.Properties[0].ClrType != typeof(Guid))
        {
            throw new InvalidOperationException(
                $"Entity type {typeof(T).Name} must have a single Guid primary key.");
        }

        return primaryKey.Properties[0].Name;
    }
}
