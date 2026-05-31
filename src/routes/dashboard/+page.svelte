<script lang="ts">
    import { goto } from '$app/navigation';
    import AppLayout from "$lib/components/layout/AppLayout.svelte";
		import TopNavBar from '../../components/TopNavBar.svelte';
    import CreateThreadModal from '../../components/CreateThreadModal.svelte';

    let showCreateThreadModal = $state(false);

	// Statistics cards data
	const stats = [
		{ label: 'Open Threads', statusColor: 'blue', value: '12', change: '+2 from yesterday', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
		{ label: 'Blockers', statusColor: 'red', value: '3', change: 'Critical Action Required', icon: 'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636', critical: true },
		{ label: 'Risks', statusColor: 'yellow', value: '8', change: '5 High Impact', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
		{ label: 'Decisions Pending', statusColor: 'purple', value: '5', change: 'Avg. latency: 14h', icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L15.232 5.232z' },
	];

	// Open threads data
	const openThreads = [
		{ status: 'Stale', statusColor: 'red', type: 'Blocker', title: 'Migration script pending', details: 'Waiting on Ravi | Auth Revamp | Updated 5 days ago', actions: ['Resolve', 'Open Timeline'] },
		{ status: 'Risk', statusColor: 'amber', type: 'Risk', title: 'Postgres peak connections hitting 85%', details: 'Unassigned | Infrastructure | Updated 2 hours ago', actions: ['Analyze', 'Context'] },
		{ status: 'Waiting', statusColor: 'blue', type: 'Waiting', title: 'UI/UX Figma review: Dark mode tokens', details: 'Waiting on Sarah | Brand Evolution | Updated 1 day ago', actions: ['Poke Sarah'], poke_count: 2 },
	];

	// Operational activity data
	const operationalActivity = [
		{ user: 'Ravi K.', action: 'resolved "DB Cluster Expansion"', time: '10:45 AM — Cloud Infrastructure', iconColor: 'green' },
		{ user: 'System', action: 'flagged new risk: L1 Latency', time: '09:12 AM — Automated Monitoring', iconColor: 'red' },
		{ user: 'Sarah P.', action: 'uploaded 12 new design tokens', time: 'Yesterday — Design System', iconColor: 'blue' },
		{ user: 'Decision Reached:', action: 'Use K8s for V3 Engine', time: 'Yesterday — Architectural Review', iconColor: 'purple' },
	];
</script>

<svelte:head>
	<title>Project Monitor | Velocity</title>
	<meta name="description" content="Management Dashboard for Project Monitoring" />
</svelte:head>

<AppLayout>
    <!-- Header -->
    <TopNavBar />

    <!-- Main content -->
    <main class="flex-1 bg-gray-50 p-6">
        <div class="h-full max-w-8xl mx-auto" onclick={() => showCreateThreadModal = false}>
            <!-- Greeting -->
            <section class="mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Good morning, Ajay</h1>
                <p class="text-gray-500">Here is what requires your attention today.</p>
            </section>

            <!-- Stats -->
            <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {#each stats as item}
                    <div class="bg-white p-5 rounded-lg border border-gray-200 relative overflow-hidden">
                        <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-{item.statusColor}-500"></div>
                        <div class="flex justify-between items-start mb-4">
                            <h3 class="text-sm font-medium text-gray-500 uppercase">{item.label}</h3>
                            <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={item.icon}></path></svg>
                        </div>
                        <p class="text-4xl font-bold text-gray-900">{item.value}</p>
                        <p class="text-sm mt-2 {item.critical ? 'text-red-500 font-semibold' : 'text-gray-500'}">
                            {item.change}
                        </p>
                    </div>
                {/each}
            </section>

            <!-- Main Dashboard Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                <!-- Open Threads Section (takes 2/3 width) -->
                <section class="lg:col-span-2 space-y-6">
                    <div class="flex justify-between items-center">
                        <h2 class="text-xl font-semibold text-gray-900">Open Threads</h2>
                        <a href="#" class="text-sm font-medium text-blue-600 hover:underline">VIEW ALL</a>
                    </div>
                    
                    <div class="space-y-4">
                    {#each openThreads as thread}
                        <div class="bg-white rounded-lg border border-gray-200 p-4 flex items-center space-x-4 relative overflow-hidden">
                            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-{thread.statusColor}-500"></div>
                            <div class="flex-1">
                                <div class="flex items-center space-x-2 mb-1">
                                    <span class="text-xs font-semibold uppercase px-2 py-0.5 rounded-full bg-{thread.statusColor}-100 text-{thread.statusColor}-700">{thread.status}</span>
                                    <span class="text-xs font-semibold uppercase text-gray-500">{thread.type}</span>
                                </div>
                                <h3 class="font-bold text-gray-900 text-md">{thread.title}</h3>
                                <p class="text-sm text-gray-500">{thread.details}</p>
                            </div>
                            <div class="flex flex-col space-y-2">
                                <div class="flex space-x-2">
                                    {#each thread.actions as action, i}
                                        <button onclick={() => goto('/thread-details')} class="text-sm font-medium px-4 py-2 rounded-md transition-colors
                                        {i === 0 ? 'bg-gray-800 text-white hover:bg-gray-900' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}">
                                            {#if action === 'Open Timeline'}
                                                <svg class="w-4 h-4 mr-1 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            {/if}
                                            {action}
                                        </button>
                                    {/each}
                                </div>
                                {#if thread.poke_count}
                                    <span class="text-sm font-bold text-gray-500">Poked: {thread.poke_count} Times</span>
                                {/if}
                            </div>
                        </div>
                    {/each}
                    </div>
                </section>

                <!-- Operational Activity Section (takes 1/3 width) -->
                <aside class="bg-gray-100 rounded-lg p-6 border border-gray-200">
                    <h2 class="text-xl font-semibold text-gray-900 mb-6">Operational Activity</h2>
                    <div class="space-y-6 relative">
                        <!-- Vertical line -->
                        <div class="absolute left-2.5 top-0 bottom-0 w-0.5 bg-gray-300"></div>

                        {#each operationalActivity as activity}
                            <div class="flex items-start space-x-4 relative">
                                <div class="w-5 h-5 bg-{activity.iconColor}-500 rounded-full z-10 border-4 border-gray-100"></div>
                                <div>
                                    <p class="text-sm text-gray-800">
                                        <span class="font-bold">{activity.user}</span>
                                        {activity.action}
                                    </p>
                                    <p class="text-xs text-gray-500 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        {/each}
                    </div>
                    <button class="mt-6 w-full text-center py-2.5 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        Full History
                    </button>
                </aside>
            </div>
        </div>
    </main>

    <!-- Floating Action Button -->
    <button onclick={() => showCreateThreadModal = true} class="fixed bottom-8 right-8 w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-transform transform hover:scale-105">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
    </button>

    <CreateThreadModal isOpen={showCreateThreadModal} on:close={() => showCreateThreadModal = false} />
</AppLayout>