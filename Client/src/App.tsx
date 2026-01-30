const { user, isLoading } = useAuth();
  const [location] = useLocation();
  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
-2
+0
    );
  }
  // Show onboarding if not logged in
  if (!user) {
    return <Onboarding />;
  }
  // User is logged in - show main app
  return (
    <div className="pb-16 min-h-screen bg-[#121212]">
      <Switch>
-5
+1
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="min-h-screen bg-[#121212] text-white p-8">
          <h1 className="text-3xl font-bold text-[#00FF00] mb-4">Corte Certo AI</h1>
          <p className="text-zinc-400 mb-8">Teste de renderização</p>
          <ProtectedRouter />
        </div>
        <ProtectedRouter />
      </TooltipProvider>
    </QueryClientProvider>
  );