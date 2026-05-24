<script lang="ts">
	// Component logic can be added here later
</script>

<svelte:head>
	<title>Velocity - Track every unresolved thread across your projects</title>
	<meta name="description" content="Velocity serves as the operational memory for engineering managers. Capture context, resolve blockers, and maintain momentum without the cognitive overhead." />
</svelte:head>

<!-- Navigation Header -->
<nav class="flex items-center justify-between px-4 py-4 lg:px-8">
	<div class="flex items-center space-x-8">
		<div class="text-xl font-semibold text-gray-900">Velocity</div>
		<div class="hidden md:flex items-center space-x-6">
			<a href="/product" class="text-gray-600 hover:text-gray-900 font-medium">Product</a>
			<a href="/features" class="text-gray-600 hover:text-gray-900 font-medium">Features</a>
			<a href="/enterprise" class="text-gray-600 hover:text-gray-900 font-medium">Enterprise</a>
		</div>
	</div>
	<div class="flex items-center space-x-4">
		<button class="p-2 rounded-md hover:bg-gray-100">
			<svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
			</svg>
		</button>
		<button class="p-2 rounded-md hover:bg-gray-100">
			<svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
			</svg>
		</button>
		<a href="/login" class="text-gray-600 hover:text-gray-900 font-medium">Login</a>
	</div>
</nav>

<!-- Main Content -->
<main class="min-h-screen bg-white">
	<!-- Hero Section -->
	<section class="relative px-4 py-16 lg:px-8 lg:py-24">
		<div class="mx-auto max-w-7xl">
			<div class="grid lg:grid-cols-2 gap-12 items-center">
				<!-- Left Column - Text Content -->
				<div class="space-y-8">
					<div class="space-y-4">
						<div class="inline-block px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-full">
							V2.4 NOW LIVE
						</div>
						<h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
							Track every unresolved thread across your projects.
						</h1>
						<p class="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
							Velocity serves as the operational memory for engineering managers. Capture context, resolve blockers, and maintain momentum without the cognitive overhead.
						</p>
					</div>
					
					<button class="inline-flex items-center px-6 py-3 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 font-medium transition-colors">
						View Demo
					</button>

					<!-- Trust Indicators -->
					<div class="flex items-center space-x-4">
						<div class="flex -space-x-2">
							<div class="w-8 h-8 bg-blue-500 rounded-full border-2 border-white"></div>
							<div class="w-8 h-8 bg-green-500 rounded-full border-2 border-white"></div>
							<div class="w-8 h-8 bg-purple-500 rounded-full border-2 border-white"></div>
						</div>
						<span class="text-sm text-gray-600">Trusted by 400+ Engineering Leaders</span>
					</div>
				</div>

				<!-- Right Column - Dashboard Mockup -->
				<div class="relative">
					<div class="bg-gray-50 rounded-lg border border-gray-200 p-6 shadow-sm">
						<!-- Dashboard Header -->
						<div class="flex items-center justify-between mb-6">
							<div class="flex items-center space-x-2">
								<div class="w-3 h-3 bg-red-500 rounded-full"></div>
								<span class="text-sm font-medium text-gray-700">Active Project: Core Engine</span>
							</div>
							<button class="text-gray-400 hover:text-gray-600">
								<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
									<path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
								</svg>
							</button>
						</div>

						<!-- Dashboard Content -->
						<div class="grid grid-cols-2 gap-6">
							<!-- Open Threads -->
							<div class="space-y-3">
								<h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">
									OPEN THREADS (4)
								</h3>
								<div class="space-y-2">
									<div class="p-3 bg-white rounded border border-gray-200">
										<h4 class="font-medium text-gray-900 text-sm">API Rate Limit Refactor</h4>
										<div class="flex items-center mt-1">
											<span class="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"></span>
											<span class="text-xs text-gray-600">BLOCKER</span>
											<span class="ml-2 text-xs text-gray-500">Updated 2h ago</span>
										</div>
									</div>
									<div class="p-3 bg-white rounded border border-gray-200">
										<h4 class="font-medium text-gray-900 text-sm">CI/CD Pipeline Flakiness</h4>
										<div class="flex items-center mt-1">
											<span class="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
											<span class="text-xs text-gray-600">IN PROGRESS</span>
											<span class="ml-2 text-xs text-gray-500">Updated 5h ago</span>
										</div>
									</div>
								</div>
							</div>

							<!-- Latest Decisions -->
							<div class="space-y-3">
								<h3 class="text-sm font-medium text-gray-500 uppercase tracking-wide">
									LATEST DECISIONS
								</h3>
								<div class="space-y-2">
									<div class="p-3 bg-white rounded border border-gray-200">
										<h4 class="font-medium text-gray-900 text-sm">Migrated Auth to OIDC</h4>
										<p class="text-xs text-gray-500 mt-1">Approved by Engineering Lead</p>
									</div>
									<div class="p-3 bg-white rounded border border-gray-200">
										<h4 class="font-medium text-gray-900 text-sm">Postponed React v18 update</h4>
										<p class="text-xs text-gray-500 mt-1">Risk: Major dependency conflict</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section class="py-20 bg-white">
		<div class="mx-auto max-w-7xl px-4 lg:px-8">
			<div class="text-center space-y-4 mb-16">
				<h2 class="text-3xl md:text-4xl font-bold text-gray-900">
					Designed for the High-Velocity Manager
				</h2>
				<p class="text-xl text-gray-600">
					Everything you need to maintain operational clarity.
				</p>
			</div>

			<div class="grid md:grid-cols-3 gap-8">
				<!-- Open Threads Card -->
				<div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
					<h3 class="text-xl font-semibold text-gray-900 mb-4">Open Threads</h3>
					<p class="text-gray-600 mb-6 leading-relaxed">
						Never lose track of a slack conversation or a meeting action item. Aggregate all unresolved discussions into a single source of truth.
					</p>
					<a href="#" class="inline-flex items-center text-gray-900 font-medium hover:text-gray-700">
						EXPLORE WORKFLOW
						<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
					</a>
				</div>

				<!-- Timeline Memory Card -->
				<div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
					<h3 class="text-xl font-semibold text-gray-900 mb-4">Timeline Memory</h3>
					<p class="text-gray-600 mb-6 leading-relaxed">
						Automatic chronological logs of engineering decisions. Go back in time to understand 'why' a decision was made, not just 'when'.
					</p>
					<a href="#" class="inline-flex items-center text-gray-900 font-medium hover:text-gray-700">
						VIEW HISTORY
						<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
					</a>
				</div>

				<!-- Operational Context Card -->
				<div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
					<h3 class="text-xl font-semibold text-gray-900 mb-4">Operational Context</h3>
					<p class="text-gray-600 mb-6 leading-relaxed">
						Link risks, blockers, and threads to specific project milestones. Keep your team aligned with the broader engineering strategy.
					</p>
					<a href="#" class="inline-flex items-center text-gray-900 font-medium hover:text-gray-700">
						LEARN MORE
						<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
						</svg>
					</a>
				</div>
			</div>
		</div>
	</section>

	<!-- Company Logos Section -->
	<section class="py-16 border-t border-gray-200">
		<div class="mx-auto max-w-7xl px-4 lg:px-8">
			<p class="text-center text-gray-500 text-sm font-medium mb-8 uppercase tracking-wide">
				POWERING LEADERS AT
			</p>
			<div class="flex justify-center items-center space-x-12 opacity-60">
				<span class="text-2xl font-bold text-gray-600">PRISM</span>
				<span class="text-2xl font-bold text-gray-600">DATAFLOW</span>
				<span class="text-2xl font-bold text-gray-600">VECTOR</span>
				<span class="text-2xl font-bold text-gray-600">NEXUS</span>
				<span class="text-2xl font-bold text-gray-600">STAX</span>
			</div>
		</div>
	</section>
</main>

<!-- Footer -->
<footer class="border-t border-gray-200 py-12">
	<div class="mx-auto max-w-7xl px-4 lg:px-8">
		<div class="grid md:grid-cols-4 gap-8">
			<!-- Company Info -->
			<div class="md:col-span-1">
				<h3 class="text-lg font-semibold text-gray-900 mb-4">Velocity</h3>
				<p class="text-gray-600 text-sm leading-relaxed">
					Building the cognitive infrastructure for the next generation of engineering management.
				</p>
			</div>

			<!-- Product Links -->
			<div>
				<h4 class="font-semibold text-gray-900 mb-4">Product</h4>
				<div class="space-y-2">
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">Changelog</a>
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">Documentation</a>
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">Security</a>
				</div>
			</div>

			<!-- Company Links -->
			<div>
				<h4 class="font-semibold text-gray-900 mb-4">Company</h4>
				<div class="space-y-2">
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">About</a>
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">Careers</a>
					<a href="#" class="block text-gray-600 hover:text-gray-900 text-sm">Privacy</a>
				</div>
			</div>

			<!-- Legal -->
			<div class="md:col-span-1 flex flex-col justify-between">
				<div class="flex items-center space-x-4 mb-4">
					<button class="p-2 rounded-md hover:bg-gray-100">
						<svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.463-2.001 4.568C14.563 13.732 13.334 14.16 12 14.16s-2.563-.428-3.567-1.432C7.328 11.623 6.6 10.018 6.431 8.16 6.1 5.448 7.6 3.16 10.8 3.16c1.737 0 3.2.613 4.2 1.44.6.528 1.1 1.188 1.4 1.92.169.413.169.853 0 1.28-.1.267-.331.4-.6.4-.169 0-.331-.067-.4-.2-.169-.333-.438-.627-.8-.867-.6-.4-1.331-.613-2.2-.613-1.969 0-3.4 1.387-3.2 3.067.169 1.387.769 2.533 1.6 3.333.769.733 1.731 1.133 2.8 1.133s2.031-.4 2.8-1.133c.831-.8 1.431-1.946 1.6-3.333.2-1.68-1.231-3.067-3.2-3.067-.4 0-.8.067-1.2.2-.331.133-.669.133-1-.067-.269-.167-.4-.467-.331-.8.067-.267.269-.467.531-.533C9.8 3.427 10.869 3.16 12 3.16c3.2 0 4.7 2.288 4.369 5z"/>
						</svg>
					</button>
					<button class="p-2 rounded-md hover:bg-gray-100">
						<svg class="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm0 2.4c5.302 0 9.6 4.298 9.6 9.6s-4.298 9.6-9.6 9.6S2.4 17.302 2.4 12 6.698 2.4 12 2.4z"/>
						</svg>
					</button>
				</div>
				<p class="text-xs text-gray-500">© 2024 Velocity Systems Inc.</p>
			</div>
		</div>
	</div>
</footer>
