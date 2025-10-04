import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Shield, 
  Award, 
  BookOpen, 
  Target, 
  Users, 
  TrendingUp, 
  CheckCircle,
  Clock,
  Star,
  Play,
  Download,
  Globe,
  Lock,
  Zap,
  Brain,
  Trophy,
  FileText,
  Video,
  Code,
  Server,
  Wifi,
  Search
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [userProgress, setUserProgress] = useState({
    completedCourses: 12,
    totalCourses: 25,
    certificationsPassed: 3,
    studyHours: 247,
    practiceTests: 89
  })

  // Simulate progress updates
  useEffect(() => {
    const interval = setInterval(() => {
      setUserProgress(prev => ({
        ...prev,
        studyHours: prev.studyHours + Math.floor(Math.random() * 2),
        practiceTests: prev.practiceTests + Math.floor(Math.random() * 1)
      }))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const certifications = [
    {
      id: 'ceh',
      name: 'Certified Ethical Hacker (CEH)',
      provider: 'EC-Council',
      level: 'Intermediate',
      duration: '40 hours',
      price: '$1,199',
      rating: 4.8,
      students: 15420,
      description: 'Master ethical hacking techniques and penetration testing methodologies',
      skills: ['Penetration Testing', 'Vulnerability Assessment', 'Network Security', 'Web Application Security'],
      color: 'bg-red-500'
    },
    {
      id: 'cissp',
      name: 'Certified Information Systems Security Professional (CISSP)',
      provider: '(ISC)²',
      level: 'Advanced',
      duration: '60 hours',
      price: '$749',
      rating: 4.9,
      students: 12850,
      description: 'Comprehensive cybersecurity management and architecture certification',
      skills: ['Security Architecture', 'Risk Management', 'Governance', 'Compliance'],
      color: 'bg-blue-500'
    },
    {
      id: 'oscp',
      name: 'Offensive Security Certified Professional (OSCP)',
      provider: 'Offensive Security',
      level: 'Expert',
      duration: '90 hours',
      price: '$1,499',
      rating: 4.7,
      students: 8930,
      description: 'Hands-on penetration testing certification with real-world scenarios',
      skills: ['Advanced Penetration Testing', 'Exploit Development', 'Post-Exploitation', 'Reporting'],
      color: 'bg-purple-500'
    },
    {
      id: 'comptia-security',
      name: 'CompTIA Security+',
      provider: 'CompTIA',
      level: 'Beginner',
      duration: '30 hours',
      price: '$370',
      rating: 4.6,
      students: 25670,
      description: 'Foundation-level cybersecurity certification covering core security concepts',
      skills: ['Network Security', 'Compliance', 'Threats & Vulnerabilities', 'Identity Management'],
      color: 'bg-green-500'
    },
    {
      id: 'cism',
      name: 'Certified Information Security Manager (CISM)',
      provider: 'ISACA',
      level: 'Advanced',
      duration: '50 hours',
      price: '$760',
      rating: 4.8,
      students: 9340,
      description: 'Information security management and governance certification',
      skills: ['Security Management', 'Risk Management', 'Incident Response', 'Governance'],
      color: 'bg-orange-500'
    },
    {
      id: 'gsec',
      name: 'GIAC Security Essentials (GSEC)',
      provider: 'SANS',
      level: 'Intermediate',
      duration: '45 hours',
      price: '$7,012',
      rating: 4.9,
      students: 6780,
      description: 'Comprehensive hands-on security skills certification',
      skills: ['Incident Handling', 'Network Security', 'Cryptography', 'Security Architecture'],
      color: 'bg-indigo-500'
    }
  ]

  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Learning",
      description: "Personalized learning paths adapted to your skill level and career goals with intelligent content recommendations."
    },
    {
      icon: <Target className="h-8 w-8 text-red-600" />,
      title: "Hands-On Labs",
      description: "Real-world cybersecurity scenarios in isolated lab environments for practical skill development."
    },
    {
      icon: <Trophy className="h-8 w-8 text-yellow-600" />,
      title: "Practice Exams",
      description: "Comprehensive practice tests that mirror actual certification exams with detailed explanations."
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Expert Mentorship",
      description: "Direct access to certified cybersecurity professionals for guidance and career advice."
    }
  ]

  const learningPaths = [
    {
      title: "Ethical Hacking Specialist",
      certifications: ["CompTIA Security+", "CEH", "OSCP"],
      duration: "6-12 months",
      difficulty: "Intermediate to Expert",
      description: "Complete path from security fundamentals to advanced penetration testing"
    },
    {
      title: "Security Manager",
      certifications: ["CompTIA Security+", "CISSP", "CISM"],
      duration: "8-15 months",
      difficulty: "Intermediate to Advanced",
      description: "Leadership track focusing on security management and governance"
    },
    {
      title: "Incident Response Specialist",
      certifications: ["CompTIA Security+", "GSEC", "GCIH"],
      duration: "6-10 months",
      difficulty: "Intermediate",
      description: "Specialized path for incident handling and digital forensics"
    }
  ]

  const stats = [
    { label: "Active Students", value: "50,000+", icon: <Users className="h-6 w-6" /> },
    { label: "Certifications Offered", value: "25+", icon: <Award className="h-6 w-6" /> },
    { label: "Success Rate", value: "94%", icon: <TrendingUp className="h-6 w-6" /> },
    { label: "Lab Environments", value: "200+", icon: <Server className="h-6 w-6" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  CyberSec Certification Hub
                </h1>
                <p className="text-sm text-gray-600">Master Your Security Career</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Sign In</Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Start Learning
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            🎯 95% Certification Pass Rate
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Master Cybersecurity
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Accelerate your cybersecurity career with comprehensive certification preparation, 
            hands-on labs, and expert guidance from industry professionals.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2 text-blue-600">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Play className="mr-2 h-5 w-5" />
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline">
              <Video className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Why Choose Our Platform?</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the most comprehensive cybersecurity certification preparation platform 
              with cutting-edge features designed for your success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-gray-50 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview" className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>Overview</span>
              </TabsTrigger>
              <TabsTrigger value="certifications" className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>Certifications</span>
              </TabsTrigger>
              <TabsTrigger value="learning-paths" className="flex items-center space-x-2">
                <Target className="h-4 w-4" />
                <span>Learning Paths</span>
              </TabsTrigger>
              <TabsTrigger value="progress" className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span>Progress</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      <span>Quick Start Guide</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">1</div>
                      <span>Choose your certification path</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">2</div>
                      <span>Complete interactive learning modules</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">3</div>
                      <span>Practice with hands-on labs</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">4</div>
                      <span>Take practice exams</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full p-2 text-sm font-bold">5</div>
                      <span>Schedule your certification exam</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      <span>Success Stories</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <p className="text-gray-600 italic">"Passed my CISSP on the first try! The practice exams were incredibly helpful."</p>
                      <p className="text-sm text-gray-500 mt-2">- Sarah M., Security Manager</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <p className="text-gray-600 italic">"The hands-on labs gave me real-world experience that made all the difference."</p>
                      <p className="text-sm text-gray-500 mt-2">- Mike R., Penetration Tester</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <p className="text-gray-600 italic">"Excellent preparation for OSCP. The methodology training was spot-on."</p>
                      <p className="text-sm text-gray-500 mt-2">- Alex K., Security Consultant</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="certifications" className="space-y-8">
              <div className="grid gap-6">
                {certifications.map((cert) => (
                  <Card key={cert.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className={`w-4 h-4 rounded-full ${cert.color}`}></div>
                            <h3 className="text-xl font-bold">{cert.name}</h3>
                            <Badge variant="outline">{cert.level}</Badge>
                          </div>
                          <p className="text-gray-600 mb-3">{cert.description}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {cert.skills.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{cert.duration}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="h-4 w-4" />
                              <span>{cert.students.toLocaleString()} students</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-500" />
                              <span>{cert.rating}</span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 lg:mt-0 lg:ml-6 text-right">
                          <div className="text-2xl font-bold text-green-600 mb-2">{cert.price}</div>
                          <div className="text-sm text-gray-500 mb-4">by {cert.provider}</div>
                          <div className="space-y-2">
                            <Button className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-purple-600">
                              Start Course
                            </Button>
                            <Button variant="outline" className="w-full lg:w-auto">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="learning-paths" className="space-y-8">
              <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
                {learningPaths.map((path, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle className="text-xl">{path.title}</CardTitle>
                      <CardDescription>{path.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-medium">{path.duration}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Difficulty:</span>
                          <span className="font-medium">{path.difficulty}</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Certifications Included:</h4>
                        <div className="space-y-1">
                          {path.certifications.map((cert, certIndex) => (
                            <div key={certIndex} className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              <span className="text-sm">{cert}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full mt-4">
                        Start Learning Path
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="progress" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-6">
                  <CardHeader>
                    <CardTitle>Learning Progress</CardTitle>
                    <CardDescription>Your certification journey overview</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Course Completion</span>
                        <span className="text-sm text-gray-500">
                          {userProgress.completedCourses}/{userProgress.totalCourses}
                        </span>
                      </div>
                      <Progress 
                        value={(userProgress.completedCourses / userProgress.totalCourses) * 100} 
                        className="h-2"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{userProgress.certificationsPassed}</div>
                        <div className="text-sm text-gray-600">Certifications Passed</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{userProgress.studyHours}</div>
                        <div className="text-sm text-gray-600">Study Hours</div>
                      </div>
                    </div>

                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">{userProgress.practiceTests}</div>
                      <div className="text-sm text-gray-600">Practice Tests Completed</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6">
                  <CardHeader>
                    <CardTitle>Recommended Next Steps</CardTitle>
                    <CardDescription>Continue your learning journey</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-100 p-2 rounded">
                          <BookOpen className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Complete CEH Module 5</h4>
                          <p className="text-sm text-gray-600">System Hacking Techniques</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="bg-green-100 p-2 rounded">
                          <Target className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Practice Lab: Web App Testing</h4>
                          <p className="text-sm text-gray-600">Hands-on vulnerability assessment</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="bg-purple-100 p-2 rounded">
                          <FileText className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">Take Practice Exam</h4>
                          <p className="text-sm text-gray-600">CEH Mock Exam #3</p>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full mt-4">
                      View All Recommendations
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h3 className="text-4xl font-bold mb-4">Ready to Advance Your Career?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of cybersecurity professionals who have accelerated their careers 
            with our comprehensive certification preparation platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">CyberSec Certification Hub</span>
              </div>
              <p className="text-gray-400 mb-4">
                Empowering cybersecurity professionals with world-class certification preparation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Certifications</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">CEH</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CISSP</a></li>
                <li><a href="#" className="hover:text-white transition-colors">OSCP</a></li>
                <li><a href="#" className="hover:text-white transition-colors">CompTIA Security+</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Practice Labs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Study Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Courses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CyberSec Certification Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
