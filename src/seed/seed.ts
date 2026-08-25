import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db';
import { env } from '../config/env';
import { Admin } from '../models/Admin';
import { Profile } from '../models/Profile';
import { SkillCategory } from '../models/SkillCategory';
import { Experience } from '../models/Experience';
import { Project } from '../models/Project';
import { Education } from '../models/Education';
import { Contribution } from '../models/Contribution';

/**
 * Idempotent seed script.
 * Uses upsert semantics keyed on natural unique fields (email/slug/company+position)
 * so re-running `npm run seed` never creates duplicate records.
 */
async function seed(): Promise<void> {
  await connectDB();

  // ---------- Admin ----------
  const adminEmail = (env.adminEmail || 'admin@rajvarma.dev').toLowerCase();
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const rawPassword = process.env.ADMIN_SEED_PASSWORD || 'ChangeMe123!';
    const passwordHash = await bcrypt.hash(rawPassword, 12);
    await Admin.create({ email: adminEmail, passwordHash, name: 'Raj Varma' });
    console.log(`[seed] Created admin ${adminEmail}`);
    if (!process.env.ADMIN_SEED_PASSWORD) {
      console.log(`[seed] NOTE: using default password "${rawPassword}" — change it after first login.`);
    }
  } else {
    console.log(`[seed] Admin ${adminEmail} already exists, skipping`);
  }

  // ---------- Profile ----------
  await Profile.findOneAndUpdate(
    {},
    {
      name: 'Raj Varma',
      title: 'Full Stack Engineer / MERN Stack Developer',
      tagline: 'MERN Stack | Node.js | React.js | Cloud & DevOps',
      summary:
        'Full Stack Engineer with 3+ years of experience building scalable web applications using Node.js, ' +
        'Express.js, React.js, MongoDB, and PostgreSQL. Proficient in RESTful API design, real-time WebSocket ' +
        'systems, AWS cloud deployments, and CI/CD automation with Docker. Proven ability to deliver ' +
        'high-quality, maintainable code in agile teams while mentoring junior engineers and driving ' +
        'engineering best practices at scale.',
      location: 'Ahmedabad, India',
      email: 'mr.rajvarma01@gmail.com',
      phone: '+91-9016858698',
      resumeUrl: '/resume/RajVarma_CV.pdf',
      socials: [
        { label: 'LinkedIn', url: 'https://linkedin.com/in/raj-varma', icon: 'linkedin' },
        { label: 'Portfolio', url: 'https://rajvarma.vercel.app', icon: 'globe' },
        { label: 'Email', url: 'mailto:mr.rajvarma01@gmail.com', icon: 'mail' },
      ],
      yearsOfExperience: 3,
    },
    { upsert: true, new: true }
  );
  console.log('[seed] Profile upserted');

  // ---------- Skills ----------
  const skillCategories = [
    {
      name: 'Backend',
      slug: 'backend',
      description: 'Server-side platforms, APIs, and real-time systems',
      icon: 'server',
      displayOrder: 1,
      skills: [
        { name: 'Node.js', proficiency: 'expert', displayOrder: 1 },
        { name: 'Express.js', proficiency: 'expert', displayOrder: 2 },
        { name: 'GraphQL', proficiency: 'advanced', displayOrder: 3 },
        { name: 'REST API Design', proficiency: 'expert', displayOrder: 4 },
        { name: 'WebSocket (Socket.io)', proficiency: 'advanced', displayOrder: 5 },
        { name: 'Python', proficiency: 'intermediate', displayOrder: 6 },
      ],
    },
    {
      name: 'Frontend',
      slug: 'frontend',
      description: 'Client-side frameworks and modern UI engineering',
      icon: 'layout',
      displayOrder: 2,
      skills: [
        { name: 'React.js', proficiency: 'expert', displayOrder: 1 },
        { name: 'Next.js', proficiency: 'advanced', displayOrder: 2 },
        { name: 'TypeScript', proficiency: 'advanced', displayOrder: 3 },
        { name: 'JavaScript (ES6+)', proficiency: 'expert', displayOrder: 4 },
        { name: 'HTML5', proficiency: 'expert', displayOrder: 5 },
        { name: 'CSS3', proficiency: 'advanced', displayOrder: 6 },
      ],
    },
    {
      name: 'Databases',
      slug: 'databases',
      description: 'Data modeling, persistence, and query optimization',
      icon: 'database',
      displayOrder: 3,
      skills: [
        { name: 'MongoDB', proficiency: 'expert', displayOrder: 1 },
        { name: 'PostgreSQL', proficiency: 'advanced', displayOrder: 2 },
        { name: 'MySQL', proficiency: 'advanced', displayOrder: 3 },
      ],
    },
    {
      name: 'Cloud & DevOps',
      slug: 'cloud-devops',
      description: 'Deployment, infrastructure, and automation',
      icon: 'cloud',
      displayOrder: 4,
      skills: [
        { name: 'AWS EC2', proficiency: 'advanced', displayOrder: 1 },
        { name: 'AWS S3', proficiency: 'advanced', displayOrder: 2 },
        { name: 'Docker', proficiency: 'advanced', displayOrder: 3 },
        { name: 'CI/CD Pipelines', proficiency: 'advanced', displayOrder: 4 },
        { name: 'Heroku', proficiency: 'intermediate', displayOrder: 5 },
        { name: 'Linux', proficiency: 'advanced', displayOrder: 6 },
        { name: 'Git', proficiency: 'expert', displayOrder: 7 },
      ],
    },
  ] as const;

  for (const category of skillCategories) {
    await SkillCategory.findOneAndUpdate({ slug: category.slug }, category, { upsert: true, new: true });
  }
  console.log(`[seed] Upserted ${skillCategories.length} skill categories`);

  // ---------- Experience ----------
  const experiences = [
    {
      company: 'Nimblechapps Pvt. Ltd.',
      position: 'Full Stack Engineer',
      location: 'Ahmedabad, India',
      startDate: new Date('2022-12-01'),
      endDate: new Date('2026-04-01'),
      isCurrent: false,
      responsibilities: [
        'Designed and developed scalable RESTful APIs with Node.js and Express.js, powering high-traffic applications serving thousands of daily active users.',
        'Built responsive frontend interfaces using React.js and Next.js, delivering seamless full-stack user experiences across multiple enterprise client projects.',
        'Engineered real-time WebSocket (Socket.io) communication modules enabling live order tracking and instant data synchronization, enhancing user engagement.',
        'Optimized PostgreSQL and MongoDB databases via advanced query tuning and schema redesign, achieving measurable performance gains in production environments.',
        'Integrated Stripe payment gateway for secure payment processing; automated CI/CD pipelines using Docker and AWS, reducing deployment errors significantly.',
        'Conducted code reviews and mentored junior developers and interns on Node.js, MongoDB, and software engineering best practices within an agile/scrum team.',
      ],
      technologies: ['Node.js', 'Express.js', 'React.js', 'Next.js', 'MongoDB', 'PostgreSQL', 'Socket.io', 'Stripe', 'Docker', 'AWS'],
      displayOrder: 1,
      isPublished: true,
    },
    {
      company: 'Learniphi Technology Pvt. Ltd.',
      position: 'Software Engineer Intern',
      location: 'Ahmedabad, India',
      startDate: new Date('2022-08-01'),
      endDate: new Date('2022-10-01'),
      isCurrent: false,
      responsibilities: [
        'Supported backend development using Python frameworks; resolved bugs and improved system reliability through debugging and testing in a collaborative agile team.',
      ],
      technologies: ['Python'],
      displayOrder: 2,
      isPublished: true,
    },
  ];

  for (const exp of experiences) {
    await Experience.findOneAndUpdate(
      { company: exp.company, position: exp.position },
      exp,
      { upsert: true, new: true }
    );
  }
  console.log(`[seed] Upserted ${experiences.length} experience entries`);

  // ---------- Projects ----------
  const projects = [
    {
      title: 'Giving For The Living',
      slug: 'giving-for-the-living',
      category: 'Web Application',
      shortDescription: 'Donation management platform with secure payment processing and reporting.',
      description:
        'Built secure APIs for donation processing and user management; architected scalable MongoDB schemas ' +
        'and real-time reporting dashboards integrated end-to-end.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Stripe'],
      featured: true,
      status: 'completed',
      features: [
        'Secure donation processing APIs',
        'User management system',
        'Real-time reporting dashboards',
        'Scalable MongoDB schema design',
      ],
      challenges: [],
      displayOrder: 1,
      isPublished: true,
      githubUrl: '',
      liveUrl: '',
    },
    {
      title: 'Scooply',
      slug: 'scooply',
      category: 'Web Application',
      shortDescription: 'Real-time ice cream delivery app with live tracking and payments.',
      description:
        'Implemented real-time WebSocket delivery tracking, admin dashboards, and Stripe payment integration ' +
        'with role-based authentication and authorization.',
      technologies: ['Node.js', 'WebSocket', 'MongoDB', 'Stripe', 'React.js'],
      featured: true,
      status: 'completed',
      features: [
        'Real-time WebSocket delivery tracking',
        'Admin dashboard',
        'Stripe payment integration',
        'Role-based authentication and authorization',
      ],
      challenges: [],
      displayOrder: 2,
      isPublished: true,
      githubUrl: '',
      liveUrl: '',
    },
  ];

  for (const project of projects) {
    await Project.findOneAndUpdate({ slug: project.slug }, project, { upsert: true, new: true });
  }
  console.log(`[seed] Upserted ${projects.length} projects`);

  // ---------- Education ----------
  await Education.findOneAndUpdate(
    { institution: 'Govt. Engineering College, Modasa (GTU)', degree: 'B.E. — Information Technology' },
    {
      institution: 'Govt. Engineering College, Modasa (GTU)',
      degree: 'B.E. — Information Technology',
      field: 'Information Technology',
      startDate: new Date('2018-06-01'),
      endDate: new Date('2022-06-01'),
      displayOrder: 1,
      isPublished: true,
    },
    { upsert: true, new: true }
  );
  console.log('[seed] Upserted education entry');

  // ---------- Contributions ----------
  const contributions = [
    {
      title: 'Real-Time Systems',
      description: 'WebSocket modules for live order tracking deployed in production environments.',
      icon: 'radio',
      displayOrder: 1,
      isPublished: true,
    },
    {
      title: 'CI/CD Automation',
      description: 'Reduced deployment errors by automating pipelines with Docker and AWS.',
      icon: 'git-branch',
      displayOrder: 2,
      isPublished: true,
    },
    {
      title: 'DB Optimization',
      description: 'Improved data retrieval performance through query optimization and schema redesign.',
      icon: 'database',
      displayOrder: 3,
      isPublished: true,
    },
    {
      title: 'Mentorship',
      description: 'Delivered hands-on technical mentorship to interns on Node.js, MongoDB, and engineering best practices.',
      icon: 'users',
      displayOrder: 4,
      isPublished: true,
    },
  ];

  for (const c of contributions) {
    await Contribution.findOneAndUpdate({ title: c.title }, c, { upsert: true, new: true });
  }
  console.log(`[seed] Upserted ${contributions.length} contributions`);

  console.log('[seed] Done.');
  await disconnectDB();
  await mongoose.connection.close();
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('[seed] Failed:', err);
    process.exit(1);
  });
