
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Shield, Terminal, Lock, User } from 'lucide-react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type FormValues = z.infer<typeof formSchema>;

export const SignInModal = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    // Here you would handle authentication
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-gray-600 text-gray-300 hover:border-cyber-green hover:text-cyber-green">
          <Lock className="mr-2 h-4 w-4" />
          Sign In
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-cyber-dark border border-cyber-green/50">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="h-5 w-5 text-cyber-green" />
            <DialogTitle className="text-xl font-mono">
              {isSignIn ? "Access Terminal" : "Create Identity"}
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="flex flex-col items-center mb-4">
            <div className="w-16 h-16 rounded-full bg-cyber-green/10 flex items-center justify-center mb-4">
              <User className="h-8 w-8 text-cyber-green" />
            </div>
            <h3 className="text-lg font-mono text-center mb-2">
              {isSignIn ? "Enter Your Credentials" : "Register New Identity"}
            </h3>
            <div className="w-12 h-1 bg-cyber-green/50 rounded-full"></div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-gray-300">USER ID</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="your.id@domain.com" 
                        className="bg-cyber-dark border-cyber-green/30 focus:border-cyber-green text-gray-200" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-cyber-pink" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-mono text-gray-300">ACCESS CODE</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        className="bg-cyber-dark border-cyber-green/30 focus:border-cyber-green text-gray-200" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-cyber-pink" />
                  </FormItem>
                )}
              />
              
              <div className="pt-2">
                <Button type="submit" className="w-full cybr-btn bg-cyber-green text-black hover:bg-cyber-green/90">
                  <Shield className="mr-2 h-4 w-4" />
                  {isSignIn ? "AUTHENTICATE" : "CREATE IDENTITY"}
                </Button>
              </div>
            </form>
          </Form>
          
          <div className="text-center mt-2">
            <button 
              onClick={() => setIsSignIn(!isSignIn)} 
              className="text-sm text-cyber-blue hover:text-cyber-purple transition-colors font-mono"
            >
              {isSignIn ? ">> Need access? Register here" : "<< Already have access? Sign in"}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SignInModal;
