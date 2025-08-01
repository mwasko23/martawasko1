import { EmailSubscribeForm } from '@/components/EmailSubscribeForm'

export default function TestBetaTesterPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="mx-auto max-w-2xl px-4">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Test Beta Tester Subscription
        </h1>
        
        <div className="rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-semibold">Beta Tester Sign Up</h2>
          <EmailSubscribeForm
            subscriberType="beta-tester"
            source="test-page"
            buttonText="Join Beta"
            successMessage="Welcome to the beta program!"
            placeholder="Enter your email to join beta"
          />
        </div>
        
        <div className="mt-6 rounded-lg bg-blue-50 p-4">
          <p className="text-sm text-blue-800">
            This is a test page for the beta-tester subscription functionality.
            The form above will subscribe you to the beta-tester list.
          </p>
        </div>
      </div>
    </div>
  )
}