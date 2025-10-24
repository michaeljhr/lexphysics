import { useState } from "react";
import { Phone, Mail, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertUserSchema, type InsertUser } from "@shared/schema";

export default function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      username: "",
      email: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const response = await apiRequest("POST", "/api/register", data);
      return response.json();
    },
    onSuccess: () => {
      form.reset();
      setShowSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setTimeout(() => setShowSuccess(false), 5000);
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Username or email already exists. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertUser) => {
    registerMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-white" data-testid="section-contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-3" data-testid="heading-contact">
            Get Started
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed" data-testid="text-contact-subtitle">
            Sign up to begin your physics learning journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Signup Form */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-2 mb-4">
              <UserPlus className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
              <h3 className="text-base font-light text-gray-800">Sign Up</h3>
            </div>
            
            {showSuccess ? (
              <div className="py-8 text-center" data-testid="success-message">
                <p className="text-sm text-gray-600 font-light">
                  ✓ Registration successful! We'll contact you soon.
                </p>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-light text-gray-600">Username</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your username" 
                            {...field}
                            className="text-sm font-light border-gray-200 focus:border-gray-400"
                            data-testid="input-username"
                          />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-light text-gray-600">Email</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="your.email@example.com" 
                            {...field}
                            className="text-sm font-light border-gray-200 focus:border-gray-400"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />
                  
                  <Button 
                    type="submit" 
                    disabled={registerMutation.isPending}
                    className="w-full rounded-full bg-gray-800 hover:bg-gray-900 text-white transition-colors duration-300 text-sm font-light"
                    data-testid="button-signup"
                  >
                    {registerMutation.isPending ? "Signing up..." : "Sign Up"}
                  </Button>
                </form>
              </Form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <Mail className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
                </div>
                <div>
                  <h3 className="text-sm font-light text-gray-800 mb-1">Email</h3>
                  <a 
                    href="mailto:lexphysics@gmail.com" 
                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300 font-light"
                    data-testid="link-email"
                  >
                    lexphysics@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <Phone className="h-5 w-5 text-gray-600" strokeWidth={1.25} />
                </div>
                <div>
                  <h3 className="text-sm font-light text-gray-800 mb-1">Phone</h3>
                  <a 
                    href="tel:617-816-7321" 
                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors duration-300 font-light"
                    data-testid="link-phone"
                  >
                    617-816-7321
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
