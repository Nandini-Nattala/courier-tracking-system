const { Shipment, User } = require('./models');
const sequelize = require('./config/database');
const bcrypt = require('bcryptjs');

const shipmentsData = [
  {
    tracking_id: 'TRK-983047-8492',
    sender_name: 'John Doe',
    sender_address: '123 Pine St, Seattle, WA 98101',
    receiver_name: 'Alice Smith',
    receiver_address: '456 Oak Ave, San Francisco, CA 94102',
    shipment_date: new Date('2026-05-28T10:00:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-109283-3920',
    sender_name: 'Sarah Connor',
    sender_address: '789 Cyberdyne Blvd, Los Angeles, CA 90001',
    receiver_name: 'John Connor',
    receiver_address: '321 Resistance Way, Denver, CO 80201',
    shipment_date: new Date('2026-05-30T14:30:00Z'),
    delivery_status: 'In Transit',
  },
  {
    tracking_id: 'TRK-582910-1849',
    sender_name: 'Bruce Wayne',
    sender_address: 'Wayne Manor, Gotham City, NJ 07001',
    receiver_name: 'Clark Kent',
    receiver_address: '344 Clinton St, Metropolis, NY 10001',
    shipment_date: new Date('2026-05-31T09:15:00Z'),
    delivery_status: 'Out For Delivery',
  },
  {
    tracking_id: 'TRK-482019-3829',
    sender_name: 'Peter Parker',
    sender_address: '20 Ingram St, Forest Hills, NY 11375',
    receiver_name: 'Tony Stark',
    receiver_address: '10880 Malibu Point, Malibu, CA 90265',
    shipment_date: new Date('2026-05-31T11:00:00Z'),
    delivery_status: 'Pending',
  },
  {
    tracking_id: 'TRK-892013-4829',
    sender_name: 'Emma Watson',
    sender_address: '12 Regent Rd, London, UK EC1A 1BB',
    receiver_name: 'Daniel Radcliffe',
    receiver_address: '45 Broadway, New York, NY 10006',
    shipment_date: new Date('2026-05-29T16:45:00Z'),
    delivery_status: 'Picked Up',
  },
  {
    tracking_id: 'TRK-294820-2910',
    sender_name: 'David Beckham',
    sender_address: '88 Old Trafford Way, Manchester, UK M16 0RA',
    receiver_name: 'Lionel Messi',
    receiver_address: '10 Camp Nou St, Miami, FL 33101',
    shipment_date: new Date('2026-04-15T08:00:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-302910-3849',
    sender_name: 'Michael Scott',
    sender_address: '1725 Slough Ave, Scranton, PA 18505',
    receiver_name: 'Jim Halpert',
    receiver_address: '900 Stamford Way, Stamford, CT 06901',
    shipment_date: new Date('2026-04-20T11:30:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-492019-9482',
    sender_name: 'Walter White',
    sender_address: '308 Negra Arroyo Lane, Albuquerque, NM 87104',
    receiver_name: 'Jesse Pinkman',
    receiver_address: '9809 Maderia Dr NE, Albuquerque, NM 87111',
    shipment_date: new Date('2026-03-10T15:20:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-104928-2849',
    sender_name: 'Sherlock Holmes',
    sender_address: '221B Baker St, London, UK NW1 6XE',
    receiver_name: 'John Watson',
    receiver_address: '56 Queen Rd, Edinburgh, UK EH1 2HG',
    shipment_date: new Date('2026-03-25T09:00:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-748392-1920',
    sender_name: 'Frodo Baggins',
    sender_address: 'Bag End, Hobbiton, The Shire',
    receiver_name: 'Samwise Gamgee',
    receiver_address: '3 Bagshot Row, Hobbiton, The Shire',
    shipment_date: new Date('2026-02-05T07:15:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-582910-2849',
    sender_name: 'Luke Skywalker',
    sender_address: 'Lars Moisture Farm, Tatooine',
    receiver_name: 'Leia Organa',
    receiver_address: 'Royal Palace, Alderaan',
    shipment_date: new Date('2026-02-18T13:40:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-392019-1092',
    sender_name: 'Harry Potter',
    sender_address: '4 Privet Drive, Little Whinging, Surrey',
    receiver_name: 'Albus Dumbledore',
    receiver_address: 'Hogwarts Castle, Highlands, Scotland',
    shipment_date: new Date('2026-01-12T10:00:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-829102-1829',
    sender_name: 'Ada Lovelace',
    sender_address: 'Ockham Park, Surrey, UK',
    receiver_name: 'Charles Babbage',
    receiver_address: '1 Dorset St, London, UK',
    shipment_date: new Date('2026-01-28T16:00:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-910293-8492',
    sender_name: 'Robert Downey Jr.',
    sender_address: '1500 Malibu Rd, Malibu, CA 90265',
    receiver_name: 'Chris Evans',
    receiver_address: '22 Boston Ave, Boston, MA 02108',
    shipment_date: new Date('2025-12-15T11:30:00Z'),
    delivery_status: 'Delivered',
  },
  {
    tracking_id: 'TRK-102938-4829',
    sender_name: 'Elon Musk',
    sender_address: '1 Rocket Rd, Hawthorne, CA 90250',
    receiver_name: 'Jeff Bezos',
    receiver_address: '1200 12th Ave S, Seattle, WA 98144',
    shipment_date: new Date('2025-11-20T14:00:00Z'),
    delivery_status: 'Delivered',
  }
];

const seedDatabase = async () => {
  try {
    // Ensure database exists
    await sequelize.ensureDatabaseExists();

    // Authenticate
    await sequelize.authenticate();
    console.log('✔ Connected to database for seeding.');

    // Force sync (drops table and re-creates it for a clean start)
    await sequelize.sync({ force: true });
    console.log('✔ Database table truncated & recreated.');

    // Bulk create
    await Shipment.bulkCreate(shipmentsData);
    console.log('✔ Successfully seeded database with 15 shipments.');

    // Seed default admin account
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    });
    console.log('✔ Successfully seeded default admin account.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Failed to seed database:', error);
    process.exit(1);
  }
};

seedDatabase();
