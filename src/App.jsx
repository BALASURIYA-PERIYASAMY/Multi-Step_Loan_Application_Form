import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FormProvider, useFormContext } from './context/FormContext';
import Layout from './components/Layout';
import Step1Personal   from './pages/Step1Personal';
import Step2Address    from './pages/Step2Address';
import Step3LoanType   from './pages/Step3LoanType';
import Step4Financial  from './pages/Step4Financial';
import Step5Documents  from './pages/Step5Documents';
import Step6Signature  from './pages/Step6Signature';
import Step7Eligibility from './pages/Step7Eligibility';
import Step8Review     from './pages/Step8Review';
import Dashboard       from './pages/Dashboard';

const STEP_COMPONENTS = [
  Step1Personal,
  Step2Address,
  Step3LoanType,
  Step4Financial,
  Step5Documents,
  Step6Signature,
  Step7Eligibility,
  Step8Review,
];

function FormRouter() {
  const { currentStep } = useFormContext();
  const StepComponent = STEP_COMPONENTS[currentStep - 1] || Step1Personal;

  return (
    <Layout showStepper={true}>
      <StepComponent />
    </Layout>
  );
}

function DashboardRouter() {
  return (
    <Layout showStepper={false}>
      <Dashboard />
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FormProvider>
        <Routes>
          <Route path="/"          element={<FormRouter />} />
          <Route path="/dashboard" element={<DashboardRouter />} />
          <Route path="*"          element={<Navigate to="/" replace />} />
        </Routes>
      </FormProvider>
    </BrowserRouter>
  );
}
