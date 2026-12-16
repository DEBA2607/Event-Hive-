using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Mvc;
using System;

namespace dotnetapp.Services
{
    public class EventService
    {
        private readonly ApplicationDbContext _context;
        public EventService(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task<IEnumerable<Event>> GetAllEvents()
        {
            
                return await _context.Events.ToListAsync();

        }
        public async Task<Event?> GetEventById(int eventId)
        {
           var obj=await _context.Events.FirstOrDefaultAsync(x=>x.EventId==eventId);
           return obj;
        }


        public async Task<bool> AddEvent(Event eventObj)
        {
            
            await _context.Events.AddAsync(eventObj);
            var result = await _context.SaveChangesAsync();
            return result > 0;

        }

        public async Task<bool> UpdateEvent(int eventId, Event eventObj)
        {
            
            var existingEvent = await _context.Events
            .FirstOrDefaultAsync(e => e.EventId == eventId);

            if (existingEvent == null)
                return false;

            
            existingEvent.Title = eventObj.Title;
            existingEvent.Category = eventObj.Category;
            existingEvent.TicketPrice = eventObj.TicketPrice;
            existingEvent.EventImage = eventObj.EventImage;
            existingEvent.Description = eventObj.Description;


            _context.Events.Update(existingEvent);
            var result = await _context.SaveChangesAsync();
            return result > 0;

        }
        public async Task<bool> DeleteEvent(int eventId)
        {
            
            var existingEvent = await _context.Events
            .FirstOrDefaultAsync(e => e.EventId == eventId);

            if (existingEvent == null)
                return false;

            _context.Events.Remove(existingEvent);
            var result = await _context.SaveChangesAsync();
            return result > 0;

        }
    }
}
