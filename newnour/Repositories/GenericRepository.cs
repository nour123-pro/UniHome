using System.Data;
using System.Runtime.CompilerServices;
using System.Threading.Tasks.Dataflow;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using newnour.Data;

namespace newnour.Repositories
{
    public class GenericRepository<T> : IGenericRepository<T> where T : class
    {
        protected readonly ApplicationDbContext _context;
        private readonly DbSet<T> _dbSet;
        public GenericRepository(ApplicationDbContext dbContext){
            _context = dbContext;
            _dbSet = _context.Set<T>();
        }

        public async Task AddAsync(T entity){
            await _dbSet.AddAsync(entity);
            await _context.SaveChangesAsync();
        }
        public async Task DeleteAsync(Guid id){
            var entity = await _dbSet.FindAsync(id);
             if(entity!=null){
                _dbSet.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<T> GetByIdAsync(Guid id){
            return await _dbSet.FindAsync(id);
        }
        public async Task UpdateAsync(T entity){
            _dbSet.Update(entity);
            await _context.SaveChangesAsync();
        }
        public async Task<IEnumerable<T>> GetAllAysc(){
            IEnumerable<T> entities = await _dbSet.ToListAsync();
            return entities;

        }

    }
}