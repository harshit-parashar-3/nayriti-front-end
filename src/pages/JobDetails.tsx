import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CalendlyWidget from '@/components/CalendlyWidget';
import { 
  MapPin, 
  Clock, 
  Users, 
  Briefcase,
  GraduationCap,
  Star,
  ArrowLeft,
  Mail,
  Building,
  TrendingUp,
  Code,
  Database,
  UserCheck,
  Calendar,
  CheckCircle,
  Target,
  Award,
  DollarSign,
  FileText,
  Phone
} from 'lucide-react';

const JobDetails = () => {
  const { jobId } = useParams();

  const jobData = {
    '1': {
      id: 1,
      title: 'HR Manager',
      department: 'Human Resources',
      type: 'Full-time',
      location: 'Jhansi, UP',
      experience: '2-4 years',
      salary: '₹4-6 LPA',
      icon: UserCheck,
      description: 'Lead talent acquisition, employee engagement, and HR operations for our growing team.',
      longDescription: 'We are seeking an experienced HR Manager to join our dynamic team and lead our human resources initiatives. This role is perfect for someone who is passionate about building great teams and creating positive workplace cultures. You will be responsible for the full spectrum of HR activities including recruitment, employee relations, performance management, and strategic HR planning.',
      responsibilities: [
        'Manage end-to-end recruitment process from job posting to onboarding',
        'Develop and implement HR policies and procedures',
        'Handle employee relations, grievances, and conflict resolution',
        'Oversee performance management and appraisal processes',
        'Maintain HR documentation and ensure legal compliance',
        'Conduct training programs and professional development initiatives',
        'Manage compensation and benefits administration',
        'Lead employee engagement and retention strategies',
        'Partner with management on organizational development',
        'Maintain HRMS and generate HR analytics reports'
      ],
      requirements: [
        'MBA/PGDM in HR or related field',
        '2-4 years of progressive HR experience',
        'Strong understanding of employment laws and regulations',
        'Excellent communication and interpersonal skills',
        'Experience with HRMS software and HR analytics',
        'Proven track record in talent acquisition',
        'Knowledge of performance management systems',
        'Strong problem-solving and decision-making abilities',
        'Ability to maintain confidentiality and handle sensitive information',
        'Leadership experience with cross-functional teams'
      ],
      skills: ['Recruitment', 'Employee Relations', 'HR Policies', 'Performance Management', 'Training & Development', 'HRMS', 'Employment Law', 'Analytics'],
      benefits: [
        'Competitive salary with performance bonuses',
        'Health insurance for employee and family',
        'Professional development opportunities',
        'Flexible working arrangements',
        'Annual performance increments',
        'Team building activities and events'
      ],
      workEnvironment: 'Modern office environment with collaborative workspace, latest HR technology tools, and supportive team culture focused on employee growth and development.',
      careerPath: 'Opportunity to grow into Senior HR Manager, HR Director, or specialized roles in talent acquisition, learning & development, or organizational development.'
    },
    '2': {
      id: 2,
      title: 'Business Development Executive',
      department: 'Sales & Marketing',
      type: 'Full-time',
      location: 'Jhansi, UP',
      experience: '1-3 years',
      salary: '₹3-5 LPA + Incentives',
      icon: TrendingUp,
      description: 'Drive business growth by identifying new opportunities and building client relationships.',
      longDescription: 'Join our sales team as a Business Development Executive and play a crucial role in expanding our client base and revenue growth. This is an excellent opportunity for someone who thrives in a target-driven environment and enjoys building relationships with clients. You will be responsible for the entire sales cycle from lead generation to deal closure.',
      responsibilities: [
        'Identify and pursue new business opportunities in the IT services market',
        'Build and maintain strong relationships with potential and existing clients',
        'Prepare compelling proposals and presentations for prospective clients',
        'Achieve monthly and quarterly sales targets and KPIs',
        'Collaborate with technical teams to ensure accurate project scoping',
        'Conduct market research to identify trends and opportunities',
        'Participate in networking events and industry conferences',
        'Maintain accurate records in CRM system',
        'Follow up on leads and nurture prospects through the sales funnel',
        'Negotiate contracts and pricing with clients'
      ],
      requirements: [
        'Bachelor\'s degree in Business, Marketing, or related field',
        '1-3 years of sales or business development experience',
        'Excellent verbal and written communication skills',
        'Strong negotiation and closing abilities',
        'Understanding of IT services industry preferred',
        'Proficiency in CRM software and sales tools',
        'Strong analytical and problem-solving skills',
        'Self-motivated with ability to work independently',
        'Willingness to travel for client meetings',
        'Goal-oriented with proven track record of meeting targets'
      ],
      skills: ['Sales', 'Client Relations', 'Lead Generation', 'Proposal Writing', 'Market Research', 'CRM', 'Negotiation', 'Presentation'],
      benefits: [
        'Attractive base salary plus performance incentives',
        'Commission structure with unlimited earning potential',
        'Travel allowances and expense reimbursements',
        'Sales achievement recognition programs',
        'Professional sales training and certification',
        'Opportunity for rapid career advancement'
      ],
      workEnvironment: 'Dynamic sales environment with access to modern sales tools, supportive team culture, and regular training on latest sales methodologies and industry trends.',
      careerPath: 'Growth opportunities to Senior BDE, Sales Manager, Regional Sales Manager, or specialized roles in account management or sales operations.'
    },
    '3': {
      id: 3,
      title: 'Website Developer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '2-5 years',
      salary: '₹5-8 LPA',
      icon: Code,
      description: 'Build responsive, user-friendly websites and web applications using modern technologies.',
      longDescription: 'We are looking for a skilled Website Developer to join our technology team and create exceptional web experiences for our clients. This role offers the opportunity to work with cutting-edge technologies and be part of exciting projects across various industries. You will work in a collaborative environment with designers, backend developers, and project managers.',
      responsibilities: [
        'Develop responsive websites and web applications using React, HTML, CSS, and JavaScript',
        'Collaborate with UI/UX designers to implement pixel-perfect designs',
        'Work with backend developers to integrate APIs and services',
        'Optimize applications for maximum speed, scalability, and SEO',
        'Ensure cross-browser compatibility and mobile responsiveness',
        'Maintain and update existing web projects and applications',
        'Implement modern development practices and coding standards',
        'Participate in code reviews and maintain code quality',
        'Stay updated with latest web development trends and technologies',
        'Troubleshoot and debug issues across different environments'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science, Web Development, or related field',
        '2-5 years of professional web development experience',
        'Proficiency in HTML5, CSS3, JavaScript (ES6+), and React',
        'Experience with responsive design and mobile-first development',
        'Knowledge of version control systems (Git)',
        'Understanding of RESTful APIs and integration',
        'Familiarity with build tools (Webpack, Vite) and package managers',
        'Experience with CSS preprocessors (Sass, Less) or CSS-in-JS',
        'Knowledge of web performance optimization techniques',
        'Strong problem-solving and debugging skills'
      ],
      skills: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Git', 'Responsive Design', 'API Integration', 'Performance Optimization'],
      benefits: [
        'Competitive salary with annual increments',
        'Flexible working hours and remote work options',
        'Latest development tools and equipment',
        'Learning budget for courses and certifications',
        'Conference attendance and tech meetup sponsorship',
        'Collaborative and innovative work environment'
      ],
      workEnvironment: 'Modern tech environment with latest development tools, flexible workspace options, regular tech talks, and collaborative culture promoting continuous learning.',
      careerPath: 'Advancement to Senior Developer, Frontend Architect, Full Stack Developer, or specialized roles in React development or UI/UX engineering.'
    },
    '4': {
      id: 4,
      title: 'Database Engineer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '3-6 years',
      salary: '₹6-10 LPA',
      icon: Database,
      description: 'Design, implement, and maintain robust database systems to support our applications.',
      longDescription: 'Join our technology team as a Database Engineer and play a critical role in designing and maintaining the data infrastructure that powers our applications. This position offers the opportunity to work with large-scale databases, implement best practices for data security and performance, and contribute to the architecture of scalable systems.',
      responsibilities: [
        'Design and optimize database schemas for maximum performance',
        'Implement comprehensive data security and backup strategies',
        'Monitor database performance and proactively troubleshoot issues',
        'Develop and maintain stored procedures, functions, and triggers',
        'Ensure data integrity and implement robust backup/recovery procedures',
        'Collaborate with development teams on database design and optimization',
        'Manage database migrations and version control',
        'Implement and maintain data warehousing solutions',
        'Create and maintain documentation for database systems',
        'Stay updated with latest database technologies and best practices'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science, Information Systems, or related field',
        '3-6 years of database administration and engineering experience',
        'Expert-level knowledge of SQL Server, MySQL, and PostgreSQL',
        'Experience with database design, normalization, and optimization',
        'Knowledge of cloud database services (AWS RDS, Azure SQL, Google Cloud SQL)',
        'Experience with data modeling and ETL processes',
        'Understanding of database security and compliance requirements',
        'Proficiency in scripting languages (Python, PowerShell, Bash)',
        'Experience with monitoring and performance tuning tools',
        'Strong analytical and troubleshooting skills'
      ],
      skills: ['SQL', 'Database Design', 'Performance Tuning', 'Data Security', 'Cloud Databases', 'ETL', 'Data Modeling', 'Backup & Recovery'],
      benefits: [
        'Competitive salary commensurate with experience',
        'Remote work flexibility with modern infrastructure',
        'Professional certification reimbursement',
        'Access to latest database technologies and tools',
        'Opportunity to work on cutting-edge data projects',
        'Collaborative environment with senior engineers'
      ],
      workEnvironment: 'Technical environment with access to enterprise-grade database systems, cloud platforms, and collaboration with experienced database professionals.',
      careerPath: 'Growth to Senior Database Engineer, Database Architect, Data Engineer, or specialized roles in cloud databases or data analytics.'
    },
    '5': {
      id: 5,
      title: 'Software Engineer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '1-4 years',
      salary: '₹4-7 LPA',
      icon: Code,
      description: 'Develop innovative software solutions and contribute to our cutting-edge projects.',
      longDescription: 'We are seeking a talented Software Engineer to join our development team and contribute to building innovative software solutions. This role offers excellent growth opportunities and the chance to work on diverse projects using modern technologies. You will be part of a collaborative team that values code quality, continuous learning, and technical excellence.',
      responsibilities: [
        'Design and develop software applications using modern programming languages',
        'Write clean, maintainable, and efficient code following best practices',
        'Participate in code reviews and contribute to improving code quality',
        'Collaborate with cross-functional teams including designers and product managers',
        'Debug and troubleshoot issues across different environments',
        'Contribute to technical documentation and knowledge sharing',
        'Stay updated with latest technology trends and programming languages',
        'Participate in agile development processes and sprint planning',
        'Implement automated testing to ensure code reliability',
        'Optimize applications for performance and scalability'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science, Software Engineering, or related field',
        '1-4 years of software development experience',
        'Proficiency in multiple programming languages (Python, Java, JavaScript, etc.)',
        'Understanding of object-oriented programming and design patterns',
        'Experience with version control systems (Git) and collaborative development',
        'Knowledge of databases and SQL',
        'Familiarity with web development frameworks and technologies',
        'Strong problem-solving and analytical thinking abilities',
        'Good communication skills and ability to work in a team',
        'Eagerness to learn new technologies and adapt to changing requirements'
      ],
      skills: ['Python', 'Java', 'JavaScript', 'React', 'Node.js', 'API Development', 'Git', 'Agile Development'],
      benefits: [
        'Competitive salary with performance-based increments',
        'Flexible working hours and remote work opportunities',
        'Learning and development budget for skills enhancement',
        'Mentorship from senior engineers and tech leads',
        'Access to latest development tools and technologies',
        'Collaborative and inclusive team environment'
      ],
      workEnvironment: 'Innovative tech environment with modern development practices, pair programming opportunities, tech talks, and focus on continuous learning and growth.',
      careerPath: 'Career advancement to Senior Software Engineer, Technical Lead, Software Architect, or specialized roles in full-stack development or DevOps.'
    }
  };

  const job = jobData[jobId as keyof typeof jobData];

  if (!job) {
    return <Navigate to="/careers" replace />;
  }

  const IconComponent = job.icon;

  return (
    <div className="space-y-0">
      {/* Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/50 to-background">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            {/* <div className="mb-6 sm:mb-8 flex items-center">
              <Button variant="outline" size="sm" asChild className="touch-manipulation">
                <Link to="/careers" className="flex items-center">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Careers
                </Link>
              </Button>
            </div> */}

            {/* Job Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
              <div className="flex items-start space-x-4 sm:space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-primary rounded-xl sm:rounded-2xl flex items-center justify-center">
                    <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 sm:mb-3">{job.title}</h1>
                  <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                    <Badge variant="secondary" className="text-sm">{job.department}</Badge>
                    <Badge variant="outline" className="text-sm">{job.type}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 sm:gap-6 text-sm sm:text-base text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{job.experience}</span>
                    </div>
        
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:min-w-[200px]">
                <Button variant="gradient" size="lg" asChild className="touch-manipulation">
                  <a href="https://docs.google.com/forms/d/e/1FAIpQLSdXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/viewform" target="_blank" rel="noopener noreferrer">
                    <Mail className="w-4 h-4 mr-2" />
                    Apply Now
                  </a>
                </Button>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Details Content */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Job Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-accent" />
                      <span>Job Overview</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                    <p className="text-foreground leading-relaxed">{job.longDescription}</p>
                  </CardContent>
                </Card>

                {/* Key Responsibilities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Target className="w-5 h-5 text-accent" />
                      <span>Key Responsibilities</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {job.responsibilities.map((responsibility, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-foreground leading-relaxed">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Requirements & Qualifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <GraduationCap className="w-5 h-5 text-accent" />
                      <span>Requirements & Qualifications</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {job.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2.5 flex-shrink-0"></div>
                          <span className="text-foreground leading-relaxed">{requirement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Work Environment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building className="w-5 h-5 text-accent" />
                      <span>Work Environment</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground leading-relaxed">{job.workEnvironment}</p>
                  </CardContent>
                </Card>

                {/* Career Growth */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <TrendingUp className="w-5 h-5 text-accent" />
                      <span>Career Growth Opportunities</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground leading-relaxed">{job.careerPath}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                
                {/* Quick Apply */}
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Apply</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="gradient" size="lg" className="w-full touch-manipulation" asChild>
                      <a href={`mailto:careers@nayriti.com?subject=Application for ${job.title}&body=Hi,%0D%0A%0D%0AI would like to apply for the ${job.title} position. Please find my resume attached.%0D%0A%0D%0AThank you for your consideration.`}>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Resume
                      </a>
                    </Button>
     
                    <div className="text-center pt-2">
                      <p className="text-xs text-muted-foreground">
                        Or call us directly at
                      </p>
                      <Button variant="link" size="sm" asChild className="p-0 h-auto">
                        <a href="tel:+91-9407541622">
                          <Phone className="w-3 h-3 mr-1" />
                          +91-9407541622
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Skills Required */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Skills Required</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Benefits & Perks */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-lg">
                      <Star className="w-4 h-4 text-accent" />
                      <span>Benefits & Perks</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-foreground leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Job Details Summary */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Job Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Department:</span>
                      <span className="text-sm font-medium">{job.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Employment Type:</span>
                      <span className="text-sm font-medium">{job.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Experience:</span>
                      <span className="text-sm font-medium">{job.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Location:</span>
                      <span className="text-sm font-medium">{job.location}</span>
                    </div>
           
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Jobs */}
      <section className="py-12 sm:py-16 bg-gradient-subtle">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Other Open Positions
              </h2>
              <p className="text-muted-foreground">
                Explore more career opportunities at Nayriti Technologies
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(jobData)
                .filter(otherJob => otherJob.id !== job.id)
                .slice(0, 3)
                .map((otherJob) => {
                  const OtherIconComponent = otherJob.icon;
                  return (
                    <Card key={otherJob.id} className="card-navbar touch-manipulation">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-start space-x-3 mb-4">
                          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                            <OtherIconComponent className="w-5 h-5 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-1">{otherJob.title}</h3>
                            <p className="text-sm text-muted-foreground">{otherJob.department}</p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{otherJob.description}</p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Button variant="outline" size="sm" asChild className="flex-1 text-xs touch-manipulation">
                            <Link to={`/careers/${otherJob.id}`}>View Details</Link>
                          </Button>
                          <Button variant="gradient" size="sm" asChild className="flex-1 text-xs touch-manipulation">
                            <a href="https://docs.google.com/forms/d/e/1FAIpQLSdXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/viewform" target="_blank" rel="noopener noreferrer">
                              Apply
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>

            <div className="text-center mt-8">
              <Button variant="outline" size="lg" asChild className="touch-manipulation">
                <Link to="/careers">
                  View All Positions
                  <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JobDetails;