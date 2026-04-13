using Microsoft.EntityFrameworkCore;
using SmartBuJo.Domain;

namespace SmartBuJo.Infrastructure;

public sealed class SmartBuJoDbContext(DbContextOptions<SmartBuJoDbContext> options) : DbContext(options)
{
	public DbSet<BuJoTask> Tasks => Set<BuJoTask>();

	protected override void OnModelCreating(ModelBuilder modelBuilder)
	{
		modelBuilder.Entity<BuJoTask>(entity =>
		{
			entity.ToTable("Tasks");
			entity.HasKey(x => x.Id);
			entity.Property(x => x.Title).HasMaxLength(200).IsRequired();
			entity.Property(x => x.Status).HasConversion<string>().HasMaxLength(16).IsRequired();
		});
	}
}
