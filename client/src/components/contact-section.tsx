import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertContactInquirySchema, type InsertContactInquiry } from "@shared/schema";
import { Phone, Mail, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const form = useForm<InsertContactInquiry>({
    resolver: zodResolver(insertContactInquirySchema),
    defaultValues: {
      firstName: "",
      email: "",
      gradeLevel: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      form.reset();
      setShowSuccessDialog(true);
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: InsertContactInquiry) => {
    contactMutation.mutate(data);
  };

  const areasOfInterest = [
    "General Physics Tutoring",
    "AP Physics Preparation", 
    "Competition Training",
    "Study Materials Access"
  ];

  return (
    <section id="contact" className="py-20 bg-white" data-testid="section-contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-3" data-testid="heading-contact">
            Learn Physics Together
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed" data-testid="text-contact-subtitle">
            Connect with our peer tutors and start learning physics together.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-base font-light text-gray-800 mb-6 text-center">Contact Information</h3>
            
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="contact-phone">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 flex items-center justify-center">
                  <Phone className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
                </div>
                <div>
                  <h4 className="text-sm font-light text-gray-800 mb-1">Phone</h4>
                  <a href="tel:617-816-7321" className="text-xs text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light" data-testid="link-phone">
                    617-816-7321
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300" data-testid="contact-email">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 flex items-center justify-center">
                  <Mail className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
                </div>
                <div>
                  <h4 className="text-sm font-light text-gray-800 mb-1">Email</h4>
                  <a href="mailto:lexphysics@gmail.com" className="text-xs text-gray-500 hover:text-gray-800 transition-colors duration-300 font-light" data-testid="link-email">
                    lexphysics@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm" data-testid="contact-form">
              <h3 className="text-base font-light text-gray-800 mb-6 text-center">Start Your Learning Journey</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-light text-gray-700">Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your name" 
                              {...field} 
                              data-testid="input-first-name"
                              className="text-sm font-light"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="gradeLevel"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-light text-gray-700">Level</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-grade-level" className="text-sm font-light">
                                <SelectValue placeholder="Grade level" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="elementary">Elementary</SelectItem>
                              <SelectItem value="middle">Middle School</SelectItem>
                              <SelectItem value="high">High School</SelectItem>
                              <SelectItem value="ap">AP Physics</SelectItem>
                              <SelectItem value="competition">Competition</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-light text-gray-700">Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email" 
                            placeholder="your@email.com" 
                            {...field} 
                            data-testid="input-email"
                            className="text-sm font-light"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gray-900 text-white hover:bg-gray-800 px-6 py-2.5 rounded-full text-sm font-light transition-all duration-300 shadow-sm hover:shadow-md"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit"
                  >
                    {contactMutation.isPending ? "Sending..." : "Get Started"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md" data-testid="success-dialog">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
              <CheckCircle className="h-6 w-6 text-gray-600" strokeWidth={1.5} />
            </div>
            <DialogTitle className="text-lg font-light text-center text-gray-800" data-testid="dialog-title">
              Request Submitted Successfully!
            </DialogTitle>
            <DialogDescription className="text-center text-sm pt-4 font-light text-gray-500" data-testid="dialog-description">
              Thank you for your interest in LexPhysics! We've received your request and will contact you soon to discuss your physics learning journey.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button 
              onClick={() => setShowSuccessDialog(false)}
              className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2 rounded-full text-sm font-light transition-all duration-300"
              data-testid="button-close-dialog"
            >
              Got it!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
