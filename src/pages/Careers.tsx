import React from 'react';
import { Link } from 'react-router-dom';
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
  ArrowRight,
  Mail,
  Building,
  TrendingUp,
  Code,
  Database,
  UserCheck,
  Calendar
} from 'lucide-react';

const Careers = () => {
  const jobOpenings = [
    {
      id: 1,
      title: 'HR Manager',
      department: 'Human Resources',
      type: 'Full-time',
      location: 'Jhansi, UP',
      experience: '2-4 years',
      salary: '₹4-6 LPA',
      icon: UserCheck,
      description: 'Lead talent acquisition, employee engagement, and HR operations for our growing team.',
      responsibilities: [
        'Manage end-to-end recruitment process',
        'Develop and implement HR policies',
        'Handle employee relations and performance management',
        'Oversee onboarding and training programs',
        'Maintain HR documentation and compliance'
      ],
      requirements: [
        'MBA/PGDM in HR or related field',
        '2-4 years of HR experience',
        'Strong communication and interpersonal skills',
        'Knowledge of labor laws and HR best practices',
        'Experience with HRMS software preferred'
      ],
      skills: ['Recruitment', 'Employee Relations', 'HR Policies', 'Performance Management', 'Training & Development']
    },
    {
      id: 2,
      title: 'Business Development Executive',
      department: 'Sales & Marketing',
      type: 'Full-time',
      location: 'Jhansi, UP',
      experience: '1-3 years',
      salary: '₹3-5 LPA + Incentives',
      icon: TrendingUp,
      description: 'Drive business growth by identifying new opportunities and building client relationships.',
      responsibilities: [
        'Identify and pursue new business opportunities',
        'Build and maintain client relationships',
        'Prepare proposals and presentations',
        'Achieve monthly and quarterly sales targets',
        'Collaborate with technical teams for project delivery'
      ],
      requirements: [
        'Bachelor\'s degree in Business, Marketing, or related field',
        '1-3 years of sales/business development experience',
        'Excellent communication and negotiation skills',
        'Understanding of IT services industry',
        'Strong analytical and problem-solving abilities'
      ],
      skills: ['Sales', 'Client Relations', 'Lead Generation', 'Proposal Writing', 'Market Research']
    },
    {
      id: 3,
      title: 'Website Developer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '2-5 years',
      salary: '₹5-8 LPA',
      icon: Code,
      description: 'Build responsive, user-friendly websites and web applications using modern technologies.',
      responsibilities: [
        'Develop responsive websites and web applications',
        'Collaborate with designers and backend developers',
        'Optimize applications for speed and scalability',
        'Maintain and update existing web projects',
        'Ensure cross-browser compatibility and mobile responsiveness'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science or related field',
        '2-5 years of web development experience',
        'Proficiency in HTML, CSS, JavaScript, React',
        'Experience with modern frameworks and tools',
        'Knowledge of responsive design principles'
      ],
      skills: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Git', 'Responsive Design']
    },
    {
      id: 4,
      title: 'Database Engineer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '3-6 years',
      salary: '₹6-10 LPA',
      icon: Database,
      description: 'Design, implement, and maintain robust database systems to support our applications.',
      responsibilities: [
        'Design and optimize database schemas',
        'Implement data security and backup strategies',
        'Monitor database performance and troubleshoot issues',
        'Develop stored procedures and database functions',
        'Ensure data integrity and implement backup/recovery procedures'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science or related field',
        '3-6 years of database administration experience',
        'Expertise in SQL Server, MySQL, PostgreSQL',
        'Knowledge of database design and optimization',
        'Experience with cloud databases (AWS, Azure)'
      ],
      skills: ['SQL', 'Database Design', 'Performance Tuning', 'Data Security', 'Cloud Databases']
    },
    {
      id: 5,
      title: 'Software Engineer',
      department: 'Technology',
      type: 'Full-time',
      location: 'Jhansi, UP / Remote',
      experience: '1-4 years',
      salary: '₹4-7 LPA',
      icon: Code,
      description: 'Develop innovative software solutions and contribute to our cutting-edge projects.',
      responsibilities: [
        'Design and develop software applications',
        'Write clean, maintainable, and efficient code',
        'Participate in code reviews and testing',
        'Collaborate with cross-functional teams',
        'Stay updated with latest technology trends'
      ],
      requirements: [
        'Bachelor\'s degree in Computer Science or related field',
        '1-4 years of software development experience',
        'Proficiency in multiple programming languages',
        'Strong problem-solving and analytical skills',
        'Experience with version control systems'
      ],
      skills: ['Python', 'Java', 'JavaScript', 'React', 'Node.js', 'API Development']
    }
  ];

  const benefits = [
    {
      icon: Building,
      title: 'Modern Office',
      description: 'State-of-the-art workspace in Jhansi with all modern amenities'
    },
    {
      icon: GraduationCap,
      title: 'Learning & Development',
      description: 'Continuous learning opportunities and skill development programs'
    },
    {
      icon: Users,
      title: 'Team Culture',
      description: 'Collaborative and inclusive work environment'
    },
    {
      icon: Star,
      title: 'Growth Opportunities',
      description: 'Clear career progression paths and leadership development'
    },
    {
      icon: Clock,
      title: 'Work-Life Balance',
      description: 'Flexible working hours and remote work options'
    },
    {
      icon: TrendingUp,
      title: 'Competitive Benefits',
      description: 'Attractive salary packages with performance incentives'
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/50 to-background">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-16 sm:py-20 lg:py-32 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6">
              Join Our <span className="text-accent">Team</span>
            </h1>
            <p className="text-responsive-lg text-muted-foreground text-readable leading-relaxed mb-6 sm:mb-8">
              Build your career with us and be part of a team that's transforming businesses through innovative technology solutions.
            </p>
            <div className="button-group justify-center">
              <Button variant="gradient" size="lg" asChild className="w-full sm:w-auto touch-manipulation">
                <a href="#openings">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  View Open Positions
                </a>
              </Button>
     
            </div>
          </div>
        </div>
      </section>

      {/* Company Culture Section */}
      <section className="py-16 sm:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Why Work With Us?
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable max-w-3xl mx-auto leading-relaxed">
              We believe in creating an environment where innovation thrives and careers flourish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="card-navbar touch-manipulation">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-primary rounded-xl sm:rounded-2xl mb-3 sm:mb-4">
                    <benefit.icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section id="openings" className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Current <span className="text-accent">Openings</span>
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable max-w-3xl mx-auto leading-relaxed">
              Explore exciting career opportunities and find your perfect role with us.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="card-navbar touch-manipulation">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-lg sm:rounded-xl flex items-center justify-center">
                          <job.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg sm:text-xl text-foreground mb-1 sm:mb-2">{job.title}</CardTitle>
                        <div className="flex flex-wrap gap-2 mb-2 sm:mb-3">
                          <Badge variant="secondary" className="text-xs">{job.department}</Badge>
                          <Badge variant="outline" className="text-xs">{job.type}</Badge>
                        </div>
                        <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{job.experience}</span>
                          </div>
                 
                        </div>
                      </div>
                    </div>
                    <div className="button-group">
                      <Button variant="outline" size="sm" asChild className="text-xs sm:text-sm touch-manipulation">
                        <Link to={`/careers/${job.id}`}>
                          View Details
                        </Link>
                      </Button>
                      <Button variant="gradient" size="sm" asChild className="text-xs sm:text-sm touch-manipulation">
                        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/viewform" target="_blank" rel="noopener noreferrer">
                          Apply Now
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">{job.description}</p>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Key Responsibilities:</h4>
                      <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                        {job.responsibilities.slice(0, 3).map((resp, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0"></div>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Required Skills:</h4>
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        {job.skills.map((skill, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-16 sm:py-20 bg-gradient-subtle">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Application Process
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable max-w-3xl mx-auto leading-relaxed">
              Our simple and transparent hiring process designed to find the best talent.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { step: '01', title: 'Apply Online', description: 'Submit your application with resume and cover letter' },
              { step: '02', title: 'Initial Screening', description: 'HR review and initial phone/video screening' },
              { step: '03', title: 'Technical Interview', description: 'Technical assessment and team interview' },
              { step: '04', title: 'Final Decision', description: 'Offer discussion and onboarding process' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="relative mx-auto w-16 h-16 sm:w-20 sm:h-20 mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary rounded-full blur-xl opacity-20"></div>
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-card border-2 border-accent/20 rounded-full flex items-center justify-center">
                    <span className="text-lg sm:text-xl font-bold text-accent">{process.step}</span>
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{process.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-accent/5 via-primary/5 to-background">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-responsive-2xl text-heading text-foreground mb-3 sm:mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-responsive-lg text-muted-foreground text-readable mb-6 sm:mb-8 leading-relaxed">
              Join our team of innovators and help us build the future of technology. We're always looking for talented individuals.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Send Resume</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Email your resume directly</p>
                  <Button variant="outline" className="w-full text-xs sm:text-sm touch-manipulation" asChild>
                    <a href="mailto:careers@nayriti.com">careers@nayriti.com</a>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Schedule Interview</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Book a consultation call</p>
                  <CalendlyWidget
                    variant="button"
                    buttonText="Book Interview"
                    className="w-full text-xs sm:text-sm"
                  />
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-all duration-300 touch-manipulation sm:col-span-2 lg:col-span-1">
                <CardContent className="p-4 sm:p-6 text-center">
                  <Building className="w-6 h-6 sm:w-8 sm:h-8 text-accent mx-auto mb-2 sm:mb-3" />
                  <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Visit Office</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">Drop by for a chat</p>
                  <Button variant="outline" className="w-full text-xs sm:text-sm touch-manipulation" asChild>
                    <a href="https://maps.google.com/maps?q=Rajgarh,+Uttar+Pradesh+284135,+India" target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;