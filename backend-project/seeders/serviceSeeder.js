const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('../models/Service');

dotenv.config();

const services = [
    {
        serviceCode: 'SRV001',
        serviceName: 'Oil Change',
        servicePrice: 15000,
        serviceDescription: 'Full engine oil drain and replacement with fresh oil and new oil filter.'
    },
    {
        serviceCode: 'SRV002',
        serviceName: 'Brake Pad Replacement',
        servicePrice: 35000,
        serviceDescription: 'Inspection and replacement of worn brake pads on front or rear axle.'
    },
    {
        serviceCode: 'SRV003',
        serviceName: 'Engine Tune-Up',
        servicePrice: 50000,
        serviceDescription: 'Complete engine tune-up including spark plugs, air filter, and ignition system check.'
    },
    {
        serviceCode: 'SRV004',
        serviceName: 'Tyre Rotation & Balancing',
        servicePrice: 12000,
        serviceDescription: 'Rotation of all four tyres to ensure even wear and wheel balancing for a smooth ride.'
    },
    {
        serviceCode: 'SRV005',
        serviceName: 'Battery Replacement',
        servicePrice: 45000,
        serviceDescription: 'Testing and replacement of a faulty car battery with a new one including installation.'
    },
    {
        serviceCode: 'SRV006',
        serviceName: 'Air Conditioning Service',
        servicePrice: 30000,
        serviceDescription: 'AC system inspection, refrigerant refill, and filter cleaning for optimal cooling performance.'
    },
    {
        serviceCode: 'SRV007',
        serviceName: 'Wheel Alignment',
        servicePrice: 18000,
        serviceDescription: 'Computerized wheel alignment adjustment to prevent uneven tyre wear and improve steering.'
    },
    {
        serviceCode: 'SRV008',
        serviceName: 'Transmission Service',
        servicePrice: 60000,
        serviceDescription: 'Transmission fluid flush and replacement, filter change, and system inspection.'
    },
    {
        serviceCode: 'SRV009',
        serviceName: 'Radiator Flush & Coolant Refill',
        servicePrice: 25000,
        serviceDescription: 'Complete radiator flush to remove old coolant and rust deposits, then refill with fresh coolant.'
    },
    {
        serviceCode: 'SRV010',
        serviceName: 'Full Car Inspection',
        servicePrice: 20000,
        serviceDescription: 'Comprehensive 50-point vehicle inspection covering engine, brakes, suspension, and electrical systems.'
    },
    {
        serviceCode: 'SRV011',
        serviceName: 'Suspension Repair',
        servicePrice: 80000,
        serviceDescription: 'Diagnosis and repair of suspension components including shock absorbers, springs, and struts.'
    },
    {
        serviceCode: 'SRV012',
        serviceName: 'Exhaust System Repair',
        servicePrice: 40000,
        serviceDescription: 'Inspection and repair of the exhaust system including muffler, exhaust pipes, and catalytic converter.'
    }
];

const seedServices = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connected');

        // Remove existing services first
        await Service.deleteMany({});
        console.log('🗑️  Existing services cleared');

        // Insert new services
        const inserted = await Service.insertMany(services);
        console.log(`✅ ${inserted.length} services successfully seeded into the database:`);
        inserted.forEach(s => console.log(`   - [${s.serviceCode}] ${s.serviceName} — ${s.servicePrice.toLocaleString()} RWF`));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding services:', error.message);
        process.exit(1);
    }
};

seedServices();
