using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;

    public GraduateService(IRepository<Graduate> graduates)
    {
        _graduates = graduates;
    }

    public Task<IReadOnlyList<Graduate>> GetAllAsync(CancellationToken cancellationToken = default)
        => _graduates.GetAllAsync(cancellationToken);

    public Task<Graduate?> GetByIdAsync(Guid graduateId, CancellationToken cancellationToken = default)
        => _graduates.GetByIdAsync(graduateId, cancellationToken);

    public Task<Graduate> CreateAsync(Graduate graduate, CancellationToken cancellationToken = default)
    {
        graduate.GraduateId = Guid.NewGuid();
        graduate.DateCreated = DateTimeOffset.UtcNow;
        graduate.LastEdited = graduate.DateCreated;
        return _graduates.AddAsync(graduate, cancellationToken);
    }

    public async Task<Graduate?> UpdateAsync(Guid graduateId, Graduate graduate, CancellationToken cancellationToken = default)
    {
        var existing = await _graduates.GetByIdAsync(graduateId, cancellationToken);
        if (existing is null) return null;

        existing.Name = graduate.Name;
        existing.Surname = graduate.Surname;
        existing.PhoneNumber = graduate.PhoneNumber;
        existing.EmailAddress = graduate.EmailAddress;
        existing.DateOfBirth = graduate.DateOfBirth;
        existing.LastEdited = DateTimeOffset.UtcNow;

        return await _graduates.UpdateAsync(existing, cancellationToken);
    }

    public Task<bool> DeleteAsync(Guid graduateId, CancellationToken cancellationToken = default)
        => _graduates.DeleteAsync(graduateId, cancellationToken);
}
