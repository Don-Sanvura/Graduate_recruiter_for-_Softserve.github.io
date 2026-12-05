using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService
{
    Task<IReadOnlyList<Graduate>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Graduate?> GetByIdAsync(Guid graduateId, CancellationToken cancellationToken = default);
    Task<Graduate> CreateAsync(Graduate graduate, CancellationToken cancellationToken = default);
    Task<Graduate?> UpdateAsync(Guid graduateId, Graduate graduate, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid graduateId, CancellationToken cancellationToken = default);
}
