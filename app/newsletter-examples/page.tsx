import { EmailSubscribeForm } from '@/components/EmailSubscribeForm';

export default function NewsletterExample() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-8">
          Newsletter Subscription Examples
        </h1>

        {/* Example 1: Basic Newsletter */}
        <section className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Basic Newsletter Signup</h2>
          <p className="text-gray-600 mb-6">
            Join our newsletter to get weekly automation tips and Excel escape strategies.
          </p>
          <EmailSubscribeForm 
            source="newsletter-page"
            subscriberType="general"
            tags={['newsletter', 'weekly-tips']}
          />
        </section>

        {/* Example 2: Beta Tester Signup */}
        <section className="bg-gradient-to-r from-orange-50 to-purple-50 rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">🚀 Become a Beta Tester</h2>
          <p className="text-gray-600 mb-6">
            Get early access to new tools and features. Help shape the future of automation!
          </p>
          <EmailSubscribeForm 
            source="beta-signup"
            subscriberType="beta-tester"
            tags={['beta', 'early-access']}
            buttonText="Join Beta Program"
            successMessage="Welcome to the beta program! We'll be in touch soon."
            placeholder="Your email for beta access"
          />
        </section>

        {/* Example 3: Inner Circle */}
        <section className="bg-gray-900 text-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-4">✨ Inner Circle Membership</h2>
          <p className="text-gray-300 mb-6">
            Join our exclusive inner circle for premium content, 1-on-1 sessions, and special perks.
          </p>
          <EmailSubscribeForm 
            source="inner-circle-page"
            subscriberType="inner-circle"
            tags={['inner-circle', 'premium']}
            buttonText="Join Inner Circle"
            successMessage="Welcome to the Inner Circle! Check your email for exclusive content."
            placeholder="Enter your email for VIP access"
            className="text-black"
          />
        </section>

        {/* Example 4: Inline Form */}
        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4">Inline Form Example</h2>
          <div className="prose max-w-none">
            <p>
              Sometimes you want to embed a subscription form right in your content. 
              Here's how it looks inline with your text:
            </p>
            
            <div className="my-6 p-4 bg-gray-50 rounded-lg">
              <p className="font-medium mb-3">
                💡 Don't miss out on automation tips!
              </p>
              <EmailSubscribeForm 
                source="inline-content"
                subscriberType="general"
                tags={['content-upgrade']}
                buttonText="Get Tips"
              />
            </div>
            
            <p>
              The form integrates seamlessly with your content flow, making it easy 
              for readers to subscribe without leaving the page.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}