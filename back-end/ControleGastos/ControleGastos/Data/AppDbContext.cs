using ControleGastos.Models;
using Microsoft.EntityFrameworkCore;
using System;

namespace ControleGastos.Data
{
    public class AppDbContext: DbContext
    {
        //Aqui que trabalhamos com o entity e a migração de dados para construção de um BD
        public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

        public DbSet<People> Peoples => Set<People>();
        public DbSet<Category> Categories => Set<Category>();
        public DbSet<Transaction> Transactions => Set<Transaction>();

        // Esse metodo é focado em colocar detalhes nos atributos, como informar qual é a chave estrangeira, chave primaira, tamanho do atributo, se é requerido e coisas mais importantes como questão de deletar dados do banco
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<People>(entity =>
            {
                entity.HasKey(p => p.Id);

                entity.Property(p => p.Name)
                    .IsRequired()
                    .HasMaxLength(200);


                entity.Property(p => p.BirthDate)
                    .IsRequired();
            });

            modelBuilder.Entity<Category>(entity =>
            {
                entity.HasKey(c => c.Id);

                entity.Property(c => c.Description)
                    .IsRequired()
                    .HasMaxLength(400);

                entity.Property(c => c.Purpose)
                    .IsRequired();
            });

            modelBuilder.Entity<Transaction>(entity =>
            {
                entity.HasKey(t => t.Id);

                entity.Property(t => t.Description)
                    .IsRequired()
                    .HasMaxLength(400);

                entity.Property(t => t.Value)
                    .IsRequired()
                    .HasPrecision(18, 2);

                entity.Property(t => t.Type)
                    .IsRequired();

                // FK: Pessoa
                entity.HasOne(t => t.People)
                    .WithMany(p => p.Transactions)
                    .HasForeignKey(t => t.PeopleId)
                    .IsRequired()
                    .OnDelete(DeleteBehavior.Cascade); //A cascata serve para caso pessoa seja deletado , todas as transações dessa pessoa é eliminada tbm.

                // FK: Categoria
                entity.HasOne(t => t.Category)
                    .WithMany()
                    .HasForeignKey(t => t.CategoryId)
                    .IsRequired()
                    .OnDelete(DeleteBehavior.Restrict); //Protege exclusão de categoria, caso tenha Transações conectadas
            });
        }
    }
}
