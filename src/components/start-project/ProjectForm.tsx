import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle, AlertCircle, Check } from 'lucide-react';

export default function ProjectForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    serviceNeeded: '',
    projectBudget: '',
    preferredTimeline: '',
    projectDescription: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const services = [
    'Website Design & Development',
    'Mobile App Development',
    'Digital Marketing',
    'Branding & Graphic Design',
    'Social Media Management',
    'SEO Optimization',
    'Video Production & Content Creation',
    'Business Automation Solutions',
  ];

  const budgets = [
    'Under $2,000',
    '$2,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $20,000',
    '$20,000+',
  ];

  const timelines = [
    'ASAP (1-2 weeks)',
    'Short Term (1 month)',
    'Medium Term (2-3 months)',
    'Long Term (3+ months)',
    'Not Sure Yet',
  ];

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.serviceNeeded) {
      newErrors.serviceNeeded = 'Please select a service';
    }
    if (!formData.projectBudget) {
      newErrors.projectBudget = 'Please select a budget range';
    }
    if (!formData.preferredTimeline) {
      newErrors.preferredTimeline = 'Please select a timeline';
    }
    if (!formData.projectDescription.trim()) {
      newErrors.projectDescription = 'Please describe your project';
    } else if (formData.projectDescription.trim().length < 20) {
      newErrors.projectDescription = 'Please provide more details about your project (min. 20 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Here you would typically send the form data to your backend
      // For now, we'll simulate an API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate success
      setSubmitStatus('success');
      setFormData({
        fullName: '',
        businessName: '',
        email: '',
        phone: '',
        serviceNeeded: '',
        projectBudget: '',
        preferredTimeline: '',
        projectDescription: '',
      });
      setTouched({});
      setErrors({});

      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="project-form" className="py-16 md:py-28 relative overflow-hidden scroll-mt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/5 to-transparent"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="section-title text-4xl md:text-5xl">Tell Us About Your Project</h2>
          <p className="section-subtitle text-base md:text-lg mt-4">
            Share your vision and let's create something amazing. We'll respond within 24 hours.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"></div>
        </div>

        {/* Form Container with Premium Styling */}
        <div className="bg-gradient-to-br from-dark-800/50 via-dark-900/50 to-dark-950/50 backdrop-blur-sm border border-dark-700 rounded-2xl p-6 md:p-10 lg:p-12 hover:border-blue-500/20 transition-all duration-300 animate-slide-up shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
            {/* Name Fields Row */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <FormField
                label="Full Name"
                name="fullName"
                type="text"
                placeholder="Your name"
                value={formData.fullName}
                error={errors.fullName}
                touched={touched.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <FormField
                label="Business Name"
                name="businessName"
                type="text"
                placeholder="Your business name"
                value={formData.businessName}
                error={errors.businessName}
                touched={touched.businessName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
            </div>

            {/* Contact Fields Row */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <FormField
                label="Email Address"
                name="email"
                type="email"
                icon={Mail}
                placeholder="your@email.com"
                value={formData.email}
                error={errors.email}
                touched={touched.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <FormField
                label="Phone / WhatsApp"
                name="phone"
                type="tel"
                icon={Phone}
                placeholder="+256 700 123 456"
                value={formData.phone}
                error={errors.phone}
                touched={touched.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
            </div>

            {/* Service Selection */}
            <SelectField
              label="What service do you need?"
              name="serviceNeeded"
              value={formData.serviceNeeded}
              error={errors.serviceNeeded}
              touched={touched.serviceNeeded}
              onChange={handleChange}
              onBlur={handleBlur}
              options={services}
              required
            />

            {/* Budget & Timeline Row */}
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <SelectField
                label="Project Budget Range"
                name="projectBudget"
                value={formData.projectBudget}
                error={errors.projectBudget}
                touched={touched.projectBudget}
                onChange={handleChange}
                onBlur={handleBlur}
                options={budgets}
                required
              />
              <SelectField
                label="Preferred Timeline"
                name="preferredTimeline"
                value={formData.preferredTimeline}
                error={errors.preferredTimeline}
                touched={touched.preferredTimeline}
                onChange={handleChange}
                onBlur={handleBlur}
                options={timelines}
                required
              />
            </div>

            {/* Project Description */}
            <div>
              <label htmlFor="projectDescription" className="block text-sm font-semibold text-white mb-3">
                <span className="flex items-center gap-2">
                  Tell us about your project
                  <span className="text-red-400 text-lg">*</span>
                </span>
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                value={formData.projectDescription}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                rows={5}
                className={`w-full px-4 py-3 bg-dark-900/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none ${
                  errors.projectDescription && touched.projectDescription
                    ? 'border-red-500/50 bg-red-500/5 focus:ring-red-500'
                    : 'border-dark-700 hover:border-dark-600'
                }`}
                placeholder="Describe your vision, goals, pain points, and any specific requirements..."
              ></textarea>
              {errors.projectDescription && touched.projectDescription && (
                <div className="mt-2 flex items-start gap-2 text-red-400 text-sm animate-slide-up">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <span>{errors.projectDescription}</span>
                </div>
              )}
              <p className="mt-2 text-xs text-gray-500">
                {formData.projectDescription.length > 0 && formData.projectDescription.length < 20
                  ? `${20 - formData.projectDescription.length} more characters needed`
                  : 'Share as much detail as you can'}
              </p>
            </div>

            {/* Trust Message */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-3 text-sm text-gray-300">
              <p className="flex items-center gap-2">
                <span className="text-blue-400">✓</span>
                <span>Your information is secure and won't be shared. We respect your privacy.</span>
              </p>
            </div>

            {/* Submit Status Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 animate-slide-up flex items-start gap-3">
                <CheckCircle size={20} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Success!</p>
                  <p className="text-sm text-green-300 mt-1">Thank you! We'll contact you within 24 hours to discuss your project.</p>
                </div>
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 animate-slide-up flex items-start gap-3">
                <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Something went wrong</p>
                  <p className="text-sm text-red-300 mt-1">Please try again or contact us on WhatsApp for immediate assistance.</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full group relative overflow-hidden btn-primary flex items-center justify-center gap-2 py-3 md:py-4 text-base md:text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/30"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-blue-200"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Project Details
                    <Send size={20} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>

            <p className="text-center text-xs md:text-sm text-gray-500">
              By submitting this form, you agree to our privacy policy and terms of service.
            </p>
          </form>
        </div>

        {/* Secondary Trust Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 md:mt-16 text-center">
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <p className="text-2xl md:text-3xl font-bold text-blue-400">24h</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Response Time</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <p className="text-2xl md:text-3xl font-bold text-blue-400">150+</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Happy Clients</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <p className="text-2xl md:text-3xl font-bold text-blue-400">98%</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Satisfaction</p>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <p className="text-2xl md:text-3xl font-bold text-blue-400">500+</p>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Projects Done</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// FormField Component for cleaner code
interface FormFieldProps {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
  icon?: React.ComponentType<any>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}

function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  error,
  touched,
  required,
  icon: Icon,
  onChange,
  onBlur,
}: FormFieldProps) {
  const showError = error && touched;

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-white mb-3">
        <span className="flex items-center gap-2">
          {Icon && <Icon size={16} className="text-blue-400" />}
          {label}
          {required && <span className="text-red-400 text-lg">*</span>}
        </span>
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        className={`w-full px-4 py-3 bg-dark-900/50 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 ${
          showError
            ? 'border-red-500/50 bg-red-500/5 focus:ring-red-500'
            : 'border-dark-700 hover:border-dark-600 focus:ring-blue-500'
        }`}
        placeholder={placeholder}
      />
      {showError && (
        <div className="mt-2 flex items-start gap-2 text-red-400 text-sm animate-slide-up">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

// SelectField Component
interface SelectFieldProps {
  label: string;
  name: string;
  value: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLSelectElement>) => void;
}

function SelectField({
  label,
  name,
  value,
  error,
  touched,
  required,
  options,
  onChange,
  onBlur,
}: SelectFieldProps) {
  const showError = error && touched;

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-white mb-3">
        <span className="flex items-center gap-2">
          {label}
          {required && <span className="text-red-400 text-lg">*</span>}
        </span>
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        required={required}
        className={`w-full px-4 py-3 bg-dark-900/50 border rounded-lg text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 appearance-none cursor-pointer ${
          showError
            ? 'border-red-500/50 bg-red-500/5 focus:ring-red-500'
            : 'border-dark-700 hover:border-dark-600 focus:ring-blue-500'
        }`}
      >
        <option value="">Select {label.toLowerCase()}...</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {showError && (
        <div className="mt-2 flex items-start gap-2 text-red-400 text-sm animate-slide-up">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
