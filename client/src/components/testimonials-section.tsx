import { Star } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30" data-testid="section-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-testimonials">
            What Students Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            Feedback from students who've worked with our team
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="testimonial-alex">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-6 italic leading-relaxed">
              "The tutors at LexPhysics really understand what it's like to be a student. They explained concepts in a way that finally made sense to me."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="Alex Chen - Student" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">Alex C.</div>
                <div className="text-sm text-muted-foreground">Junior, Local High School</div>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="testimonial-maria">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-6 italic leading-relaxed">
              "Working with LexPhysics helped me feel more confident in physics class. The peer-to-peer approach made learning less intimidating."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616b669ad11?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="Maria Rodriguez - Parent" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">Sarah M.</div>
                <div className="text-sm text-muted-foreground">Sophomore, Local High School</div>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-100 hover:border-accent/20 transition-all duration-300 group" data-testid="testimonial-david">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-muted-foreground mb-6 italic leading-relaxed">
              "The competition prep sessions helped me improve my problem-solving speed and accuracy. Great practice for physics contests."
            </p>
            <div className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="David Kim - Competition Student" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div>
                <div className="font-semibold text-foreground">David L.</div>
                <div className="text-sm text-muted-foreground">Senior, Local High School</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-100 p-10" data-testid="mission-statement">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="heading-mission">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We believe that every student can succeed in physics with the right support and approach. 
              As students ourselves, we're passionate about making physics more accessible and enjoyable for our community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
