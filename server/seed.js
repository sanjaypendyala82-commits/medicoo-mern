require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Country = require('./models/Country');
const University = require('./models/University');
const Blog = require('./models/Blog');
const Category = require('./models/Category');
const Faq = require('./models/Faq');
const Testimonial = require('./models/Testimonial');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sarathi-overseas';

const COUNTRIES_DATA = [
  {
    name: 'Russia',
    overview: 'Russia is one of the most popular destinations for Indian medical aspirants, offering world-class government universities, WHO/NMC recognition, and 100% English medium MBBS programs.',
    whyStudyHere: 'Affordable tuition fees starting from $3,000/yr, no donation, advanced clinical research labs, and dedicated Indian student hostels with mess.',
    advantages: ['100% NMC & WHO Recognized', 'High FMGE & USMLE Pass Rates', 'Dedicated Indian Veg & Non-Veg Mess', 'No Entrance Exam Needed'],
    eligibility: '50% in PCB in 12th Std + Qualified NEET Score.',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard, Photographs.',
    admissionProcess: 'Free Counselling -> University Application -> Invitation Letter -> Student Visa -> Airport Departure.',
    tuitionFeeRange: { min: 3000, max: 6000, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Modern on-campus dormitories with 24/7 CCTV, heating, Wi-Fi, and Indian mess.',
    visaInfo: 'Guaranteed 100% visa processing by Medico Overseas documentation team.',
    fmgeNextInfo: 'Integrated FMGE / NExT test preparation provided alongside regular classes.',
    universityCount: 2,
    isPublished: true,
  },
  {
    name: 'Georgia',
    overview: 'Georgia offers European-standard medical education with high FMGE passing rates, safe campuses, and full English medium clinical training.',
    whyStudyHere: 'Safety ranked #1 in Europe, European curriculum, 100% English instruction, and direct clinical exposure in modern hospitals.',
    advantages: ['European Union Standard Education', 'High Safety Index', '100% English Medium', 'USMLE & NExT Aligned'],
    eligibility: '50% in PCB in 12th Std + Qualified NEET Score (130+ marks).',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard.',
    admissionProcess: 'Apply online -> Video Interview (if required) -> Ministry Approval -> Visa -> Fly to Tbilisi.',
    tuitionFeeRange: { min: 4500, max: 7500, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Fully furnished apartments and university hostels within walking distance.',
    visaInfo: 'Simple document verification with 100% visa success rate.',
    fmgeNextInfo: 'Curriculum structured according to WFME and NMC NExT guidelines.',
    universityCount: 2,
    isPublished: true,
  },
  {
    name: 'Kyrgyzstan',
    overview: 'Kyrgyzstan is the most cost-effective destination for MBBS abroad, offering a 5-year degree program recognized globally.',
    whyStudyHere: 'Ultra-affordable tuition fees, 5-year course duration saving 1 full year, and close geographical proximity to India.',
    advantages: ['5-Year MBBS Program (Save 1 Year)', 'Tuition Fees from $2,800/yr', 'Indian Mess Available', 'Direct Admission'],
    eligibility: '50% in PCB + NEET Qualified.',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard.',
    admissionProcess: 'Document Submission -> University Offer -> Visa Stamping -> Group Departure.',
    tuitionFeeRange: { min: 2800, max: 4000, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Hostel facilities inside university campus with Indian cooks.',
    visaInfo: 'Fast-track visa processing within 10-15 business days.',
    fmgeNextInfo: 'NMC NExT curriculum mock tests conducted regularly.',
    universityCount: 2,
    isPublished: true,
  },
  {
    name: 'Uzbekistan',
    overview: 'Uzbekistan features top state medical universities with affordable fee structures, high-end infrastructure, and warm cultural ties with India.',
    whyStudyHere: 'State-run medical institutes, low cost of living, 5.5-year duration, and high safety standards for male and female students.',
    advantages: ['State Medical Universities', 'Low Cost of Living ($120/mo)', 'Safe Environment', 'Experienced Faculty'],
    eligibility: '50% in PCB + NEET Qualified.',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard.',
    admissionProcess: 'Free Counselling -> Application -> University Invitation -> Visa -> Departure.',
    tuitionFeeRange: { min: 3000, max: 4200, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Comfortable air-conditioned hostels with Indian food service.',
    visaInfo: 'Direct embassy visa issuance with Medico Overseas support.',
    fmgeNextInfo: 'Subject-wise screening test coaching from 1st year.',
    universityCount: 2,
    isPublished: true,
  },
  {
    name: 'Armenia',
    overview: 'Armenia provides quality medical education with affordable fee packages, European living standards, and NMC recognized medical colleges.',
    whyStudyHere: 'High literacy rate, peaceful country, English medium courses, and experienced clinical professors.',
    advantages: ['NMC & WHO Listed', 'European Cultural Environment', 'No Capitation Fee', 'Affordable Living'],
    eligibility: '50% in PCB in 12th + Qualified NEET Score.',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard.',
    admissionProcess: 'Apply -> Ministry Registration -> Admission Letter -> Visa -> Travel.',
    tuitionFeeRange: { min: 3500, max: 5000, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Student hostels with modern amenities and Indian food.',
    visaInfo: 'Hassle-free visa stamping.',
    fmgeNextInfo: 'Regular clinical seminars and licensing exam prep.',
    universityCount: 1,
    isPublished: true,
  },
  {
    name: 'Vietnam',
    overview: 'Vietnam is a modern, rapidly growing destination for Indian medical aspirants, offering English-medium MBBS courses with international clinical exposure.',
    whyStudyHere: 'Modern hospital infrastructure, tropical climate similar to India, 100% English medium, and affordable living costs.',
    advantages: ['Modern Medical Facilities', 'Similar Tropical Diseases Exposure', '100% English Medium', 'Friendly Community'],
    eligibility: '50% in PCB + NEET Qualified.',
    admissionRequirements: '10th & 12th Marksheets, Passport, NEET Scorecard.',
    admissionProcess: 'Document Review -> Offer Letter -> Visa -> Group Departure.',
    tuitionFeeRange: { min: 4000, max: 5500, currency: 'USD', note: 'Per Academic Year' },
    hostelInfo: 'Air-conditioned modern dormitories.',
    visaInfo: 'Express visa assistance by Medico Overseas team.',
    fmgeNextInfo: 'Hands-on clinical rotations matching NMC requirements.',
    universityCount: 1,
    isPublished: true,
  },
];

async function seedData() {
  try {
    console.log('[Seed] Connecting to MongoDB at:', MONGODB_URI);
    await mongoose.connect(MONGODB_URI);
    console.log('[Seed] Connected successfully.');

    // 1. Create Super Admin User
    let admin = await User.findOne({ email: 'admin@medicooverseas.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Super Admin',
        email: 'admin@medicooverseas.com',
        password: 'AdminPassword123',
        role: 'Super Admin',
      });
      console.log('[Seed] Created Super Admin: admin@medicooverseas.com / AdminPassword123');
    } else {
      console.log('[Seed] Super Admin account already exists.');
    }

    // 2. Create Category
    let category = await Category.findOne({ name: 'MBBS Abroad Guidance' });
    if (!category) {
      category = await Category.create({
        name: 'MBBS Abroad Guidance',
        description: 'Comprehensive guides and expert advice for studying MBBS abroad.',
      });
      console.log('[Seed] Created Category.');
    }

    // 3. Create All 6 Countries & Universities
    for (const cData of COUNTRIES_DATA) {
      let country = await Country.findOne({ name: cData.name });
      if (!country) {
        country = await Country.create({ ...cData, createdBy: admin._id });
        console.log(`[Seed] Created Country: ${cData.name}`);
      }

      // Sample University for Country
      let uni = await University.findOne({ name: `${cData.name} State Medical University` });
      if (!uni) {
        await University.create({
          name: `${cData.name} State Medical University`,
          country: country._id,
          city: 'Capital City',
          description: `Premier state government medical university in ${cData.name} offering NMC & WHO recognized 100% English medium MBBS course.`,
          establishedYear: 1950,
          ranking: `#1 State Medical University in ${cData.name}`,
          recognition: ['NMC', 'WHO', 'ECFMG', 'FAIMER'],
          courses: [{ name: 'General Medicine (MBBS)', durationYears: 6, medium: 'English' }],
          tuitionFee: { amount: cData.tuitionFeeRange.min, currency: 'USD', period: 'per year', note: 'Includes tuition & practical lab fees' },
          hostelFee: { amount: 500, currency: 'USD', period: 'per year', note: 'Includes accommodation & utilities' },
          eligibility: '50% in PCB + NEET Qualified.',
          admissionProcess: 'Direct admission based on 12th PCB marks and NEET score.',
          clinicalTrainingInfo: 'Clinical clerkships performed at affiliated teaching hospitals.',
          facilities: ['Modern Laboratories', 'Clinical Simulation Center', 'Indian Mess', 'Central Library'],
          isPublished: true,
          createdBy: admin._id,
        });
        console.log(`[Seed] Created University for ${cData.name}`);
      }
    }

    // 4. Create Sample Blog
    let blog = await Blog.findOne({ title: 'Complete Guide to MBBS Abroad 2026: Russia, Georgia, Central Asia' });
    if (!blog) {
      await Blog.create({
        title: 'Complete Guide to MBBS Abroad 2026: Russia, Georgia, Central Asia',
        excerpt: 'Everything you need to know about eligibility, NMC guidelines, fee structure, top universities, and visa process.',
        content: `Pursuing MBBS abroad is an incredible opportunity for Indian students.\n\nKey Highlights:\n1. 100% NMC & WHO Recognized Universities\n2. Affordable tuition starting from $2,800/yr\n3. Complete 6-year English medium curriculum\n4. High FMGE/NExT pass rates\n\nContact Medico Overseas today to book your free counselling session!`,
        category: category._id,
        author: admin._id,
        status: 'published',
        publishedAt: new Date(),
        featuredImage: { url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800' },
      });
      console.log('[Seed] Created Medico Overseas Blog.');
    }

    // 5. Create Sample FAQ
    let faq = await Faq.findOne({ question: 'Is NEET mandatory for studying MBBS abroad?' });
    if (!faq) {
      await Faq.create({
        question: 'Is NEET mandatory for studying MBBS abroad?',
        answer: 'Yes, qualifying NEET is mandatory for Indian students who wish to practice medicine in India after completing their MBBS abroad.',
        category: 'General',
        displayOrder: 1,
        isPublished: true,
      });
      console.log('[Seed] Created FAQ.');
    }

    // 6. Create Sample Testimonial
    let testimonial = await Testimonial.findOne({ studentName: 'Rahul Sharma' });
    if (!testimonial) {
      await Testimonial.create({
        studentName: 'Rahul Sharma',
        message: 'Medico Overseas made my entire admission process seamless. From documentation to visa support and airport pickup in Georgia, they were with me at every step.',
        rating: 5,
        isPublished: true,
      });
      console.log('[Seed] Created Testimonial.');
    }

    console.log('\n[Seed] Medico Overseas Database seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Error during seeding:', err);
    process.exit(1);
  }
}

seedData();
