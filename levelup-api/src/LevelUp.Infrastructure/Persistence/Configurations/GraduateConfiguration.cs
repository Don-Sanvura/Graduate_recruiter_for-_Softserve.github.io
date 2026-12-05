using LevelUp.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace LevelUp.Infrastructure.Persistence.Configurations;

public class GraduateConfiguration : IEntityTypeConfiguration<Graduate>
{
    public void Configure(EntityTypeBuilder<Graduate> builder)
    {
        builder.ToTable("Graduates");

        builder.HasKey(g => g.GraduateId);

        // The application assigns the Guid, so the EF providers and the JSON file provider behave the same.
        builder.Property(g => g.GraduateId).ValueGeneratedNever();
        builder.Property(g => g.Name).HasMaxLength(100).IsRequired();
        builder.Property(g => g.Surname).HasMaxLength(100).IsRequired();
        builder.Property(g => g.PhoneNumber).HasMaxLength(30).IsRequired();
        builder.Property(g => g.EmailAddress).HasMaxLength(254).IsRequired();
        builder.Property(g => g.DateOfBirth).IsRequired();
        builder.Property(g => g.DateCreated).IsRequired();
        builder.Property(g => g.LastEdited).IsRequired();
    }
}
