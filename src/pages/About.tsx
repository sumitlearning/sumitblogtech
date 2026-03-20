import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg xl:text-xl opacity-90">
            Learn more about Sumit TechBlog and our mission
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg text-foreground leading-relaxed mb-6">
            Welcome to Sumit TechBlog, your premier destination for cutting-edge technology insights, 
            innovation trends, and digital transformation strategies. We are passionate about exploring 
            the ever-evolving world of technology and sharing our knowledge with a global audience.
          </p>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            Founded with a vision to bridge the gap between complex technological concepts and practical 
            applications, we strive to deliver content that is both informative and accessible. Our team 
            of experienced writers and industry experts work tirelessly to bring you the latest news, 
            in-depth analysis, and actionable insights across multiple technology domains.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Target className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To empower individuals and organizations with the knowledge and insights needed to 
                navigate the digital landscape and harness the power of technology for growth and innovation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Eye className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To become the world's most trusted source for technology insights, fostering a community 
                of learners and innovators who shape the future of digital transformation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Award className="h-12 w-12 text-primary mb-4" />
              <CardTitle>Our Values</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Excellence, integrity, and innovation guide everything we do. We are committed to 
                delivering high-quality content that educates, inspires, and drives positive change.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-muted rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">What We Cover</h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Technology Trends</h3>
              <p className="text-muted-foreground">
                Stay updated with the latest technological advancements and emerging trends.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Innovation Insights</h3>
              <p className="text-muted-foreground">
                Discover breakthrough innovations and disruptive technologies shaping our future.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">AI & Automation</h3>
              <p className="text-muted-foreground">
                Explore artificial intelligence and automation solutions transforming industries.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Web Development</h3>
              <p className="text-muted-foreground">
                Learn best practices for website design, development, and optimization.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">SEO Strategies</h3>
              <p className="text-muted-foreground">
                Master search engine optimization techniques to boost your online presence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Digital Marketing</h3>
              <p className="text-muted-foreground">
                Unlock growth strategies and marketing tactics for the digital age.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
