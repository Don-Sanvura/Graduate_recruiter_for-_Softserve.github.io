using LevelUp.Domain.Common;

namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    public Guid GraduateId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Surname { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string EmailAddress { get; set; } = string.Empty;
    public DateOnly DateOfBirth { get; set; }
    public DateTimeOffset DateCreated { get; set; }
    public DateTimeOffset LastEdited { get; set; }

    public string FullName => $"{Name} {Surname}".Trim();
    public int Age
    {
        get
        {
            if (DateOfBirth == default) return 0;
            var today = DateOnly.FromDateTime(DateTime.UtcNow);
            var age = today.Year - DateOfBirth.Year;
            if (DateOfBirth > today.AddYears(-age)) age--;
            return age;
        }
    }

    // Exposes GraduateId to the generic repositories without adding a second "Id" property
    // to the model (explicit interface members are ignored by EF Core and the JSON serializer).
    Guid IEntity.Id => GraduateId;
}
