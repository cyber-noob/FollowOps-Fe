<script lang="ts">
    import AppLayout from "$lib/components/layout/AppLayout.svelte";
    import gavel from '$lib/assets/gavel.svg';
    import { TicketStates } from '$lib';

    let activityStream = $state([
        { type: 'ACTIVE', color: 'blue', user: 'Sarah Jenkins', avatar: 'https://i.pravatar.cc/40?u=sarah', action: 'modified Subnet Settings', details: 'Updated the routing table for `vpc-main-public` to include the specific CIDR block 10.0.4.0/24. Awaiting propagation status.', time: '12m ago' },
        { type: 'UPDATE', color: 'violet', user: 'Marcus Thorne', avatar: 'https://i.pravatar.cc/40?u=marcus', action: 'Decision Mode', details: 'Proceeding with regional failover test at 02:00 UTC. Approved by SRE Council.', time: '4h ago' },
        { type: 'BLOCKER', color: 'red', user: 'System Monitor', avatar: null, action: 'Blocker Identified', details: 'P99 latency crossed 200ms threshold for 5 consecutive minutes in primary region.', tag: 'AWS_RDS_LATENCY_P99_EXCEEDED', time: '1h ago' },
    ])

    const keyDecisions = [
        { title: 'Regional failover scheduled for UTC 02:00', user: 'Marcus Thorne', time: '4h ago', completed: true },
        { title: 'Subnet CIDR 10.0.4.0/24 Whitelisted', user: 'Security Team', time: '1d ago', completed: true },
        { title: 'Standardized VPC Peering Protocol', user: 'Architecture Board', time: '5d ago', completed: true },
    ];

    const blockersAndRisks = [
        { type: 'blocker', title: 'Latency Threshold Violation', details: 'P99 Latency spikes preventing stable failover drill.', user: 'System Monitor', time: '1h ago', active: true },
        { type: 'risk', title: 'VPC Peering Request Pending', details: 'Resolved by Alex Rivera', time: '3d ago', active: false },
    ];

    const originatingSources = [
        { type: 'Slack Conversations', source: '#ops-critical', message: '"... someone check if the secondary region is also seeing the 200ms jump ..."' },
        { type: 'Email Communications', source: 'From Security Lead', message: '"Final approval for the CIDR whitelist is attached. Proceed with caution.' },
        { type: 'Google Chat', source: 'Space: Infra-Updates', message: '"Routing table for vpc-main-public has been updated. Propagating now.' },
    ];

    const colorClasses: { [key: string]: { normal: string, selected: string } } = {
        blue: { normal: 'text-blue-700 bg-blue-100 border-blue-200 hover:bg-blue-200', selected: 'bg-blue-600 text-white border-blue-600 border border-4 border-black p-4' },
        yellow: { normal: 'text-yellow-700 bg-yellow-100 border-yellow-200 hover:bg-yellow-200', selected: 'bg-yellow-500 text-white border-yellow-500 border border-4 border-black p-4' },
        red: { normal: 'text-red-700 bg-red-100 border-red-200 hover:bg-red-200', selected: 'bg-red-600 text-white border-red-600 border border-4 border-black p-4' },
        orange: { normal: 'text-orange-700 bg-orange-100 border-orange-200 hover:bg-orange-200', selected: 'bg-orange-500 text-white border-orange-500 border border-4 border-black p-4' },
        green: { normal: 'text-green-700 bg-green-100 border-green-200 hover:bg-green-200', selected: 'bg-green-600 text-white border-green-600 border border-4 border-black p-4' },
        violet: { normal: 'text-violet-700 bg-violet-100 border-violet-200 hover:bg-violet-200', selected: 'bg-violet-600 text-white border-violet-600 border border-4 border-black p-4' },
    };

    let selectedStatus = $state('');
    $inspect(selectedStatus)

    function handleStatusClick(status: string, color: string) {
        if (selectedStatus === status) {
            selectedStatus = ''; // Toggle off
        } else {
            selectedStatus = status; // Select
            statusUpdate.color = color
            statusUpdate.type = selectedStatus
        }
    }

    let statusUpdate = $state({
        type: '',
        color: 'red',
        summary: '',
        description: '',
    })
    function addUpdate(statusUpdate: IThreadUpdate) {
        activityStream = [...activityStream, {
            type: statusUpdate.type,
            color: statusUpdate.color,
            action: statusUpdate.summary,
            details: statusUpdate.description,
            user: 'Self',
            avatar: null,
            tag: '',
            time: 'now',
        }]
    }

    /****************** Custom Dropdown for Main ticket State *******************/
    let isOpen = $state(false);
    let mainTicketSelectedStatus: {status: string, color: string} = $state({
        status: 'ACTIVE',
        color: 'green'
    });

    function selectOption(name: string, color: string) {
        mainTicketSelectedStatus = {
            status: name,
            color: color
        }
        isOpen = false;
    }

    const customDropdownColors: {[key: string]: string} = {
        blue: 'bg-blue-500',
        yellow: 'bg-yellow-500',
        red: 'bg-red-500',
        green: 'bg-green-500',
        orange: 'bg-orange-500',
        violet: 'bg-violet-500',
    }
    /****************** ************************************ *******************/
</script>

<svelte:head>
	<title>T-882 | Database Migration Latency in us-east-1</title>
</svelte:head>

<AppLayout>
    <!-- Page Header -->
    <header class="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
		<div class="flex items-center space-x-3">
            <a href="/dashboard" class="text-gray-500 hover:bg-gray-100 p-2 rounded-md"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></a>
            <span class="px-2 py-1 text-sm font-medium bg-gray-200 text-gray-700 rounded-md">Threads</span>
            <span class="px-2 py-1 text-sm font-medium bg-gray-200 text-gray-700 rounded-md">Integrations</span>
        </div>
		<div class="flex items-center space-x-4">
            <button class="p-2 rounded-md text-gray-600 hover:bg-gray-100"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
			<a href="#" class="text-sm font-medium text-gray-700">Login</a>
            <button class="px-4 py-2 bg-gray-800 text-white rounded-md text-sm font-medium hover:bg-gray-900">Try Demo</button>
		</div>
	</header>

    <!-- Main Content -->
    <main class="flex-1 bg-white p-6">
        <div class="max-w-8xl mx-auto">
            <!-- Thread Title -->
            <section class="mb-6 p-6 border-gray-300 border-b">
                <div class="flex items-center text-sm text-gray-500 mb-2">
                    <span class="font-mono bg-gray-100 px-2 py-1 rounded-md">T-882</span>
                    <span class="mx-2">·</span>
                    <span>Created 2 days ago by Alex Rivera</span>
                </div>
                <div class="flex items-center justify-between">
                    <h1 class="text-3xl font-bold text-gray-900">Database Migration Latency in us-east-1</h1>

                    <!-- Custom Dropdown -->
                    <div class="relative w-64 font-sans">
                        <button
                          type="button"
                          onclick={() => isOpen = !isOpen}
                          class="flex flex-row items-center space-x-4 px-3 py-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50"
                        >
                            <span class="w-2.5 h-2.5 {customDropdownColors[mainTicketSelectedStatus?.color]} rounded-full"></span>
                            <span  class="text-sm font-medium text-gray-800">{mainTicketSelectedStatus?.status}</span>
                            <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </button>

                        {#if isOpen}
                            <ul class="absolute z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto p-0 m-0 list-none">
                                {#each TicketStates as ticketState}
                                    <li>
                                        <button
                                          type="button"
                                          onclick={() => selectOption(ticketState.status, ticketState.color)}
                                          class="flex w-full items-center space-x-4 px-3 py-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50"
                                        >
                                            <span class="w-2.5 h-2.5 {customDropdownColors[ticketState.color]} rounded-full"></span>
                                            <span class="text-sm font-medium text-gray-800">{ticketState.status}</span>
    <!--                                        <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{ticketState.status}</span>-->
                                        </button>
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </div>
                </div>
            </section>

            <!-- Two Column Layout -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

                <!-- Left Column -->
                <div class="lg:col-span-2 space-y-8">
                    <!-- Summary -->
                    <section class="border-gray-200 border p-4 rounded-xl">
                        <h2 class="text-lg font-semibold text-gray-900 mb-3">Summary</h2>
                        <div class="prose prose-sm max-w-none text-gray-600 space-y-4">
                            <p>Investigation into persistent 200ms latency spikes during primary RDS failover drills. Current telemetry suggests a mismatch in the subnet group configuration between the primary and the standby instances.</p>
                            <blockquote class="border-l-4 border-gray-300 pl-4 py-2 italic">
                                "The bottleneck appears to be localized to the VPC peering link established last Tuesday." — Core Infrastructure Team
                            </blockquote>
                        </div>
                    </section>

                    <!-- Activity Stream -->
                    <section class="border-gray-200 border p-4 space-y-12 rounded-sm">
                        <div class="flex justify-between items-center mb-4">
                            <h2 class="text-lg font-semibold text-gray-900">Activity Stream</h2>
                            <div class="flex items-center space-x-2">
                                <button class="px-3 py-1.5 bg-gray-800 text-white rounded-md text-sm font-medium">All</button>
                                <button class="px-3 py-1.5 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Comments</button>
                            </div>
                        </div>

                        <div class="space-y-6">
                            {#each activityStream as item}
                                <div class="flex space-x-4">
                                    <div class="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center">
                                        {#if item.avatar}
                                            <img src={item.avatar} alt="{item.user} avatar" class="w-full h-full rounded-full">
                                        {:else if item.type === 'blocker'}
                                            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                        {/if}
                                    </div>
                                    <div class="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-4">
                                        <div class="flex justify-between items-center mb-2">
                                            <div class="flex flex-row items-center space-x-2">
                                                <p class="text-sm font-medium text-gray-900"><span class="font-bold">{item.user}</span> {item.action}</p>
                                                <span class="text-xs font-semibold uppercase px-2 py-0.5 rounded-full {colorClasses[item.color].normal}">{item.type}</span>
                                            </div>
                                            <span class="text-xs text-gray-500">{item.time}</span>
                                        </div>
                                        <div class="text-sm text-gray-600">
                                            <p>{item.details}</p>
                                            {#if item.tag}
                                                <span class="mt-2 inline-block font-mono text-xs bg-red-100 text-red-700 px-2 py-1 rounded">{item.tag}</span>
                                            {/if}
                                        </div>
                                    </div>
                                </div>
                            {/each}
                        </div>

                        <!-- Chat Box for Updates -->
                        <div class="max-w-8xl mx-auto">
                            <div class="flex items-center space-x-4 mb-3">
                                <button class="flex items-center space-x-2 text-sm font-medium border border-gray-300 px-3 py-1.5 rounded-md hover:bg-gray-50">
                                    <span>Target: Regression Thread (#LOGIN-API)</span>
                                    <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                </button>
                                <div class="w-px h-6 bg-gray-300"></div>
                                <div class="flex items-center space-x-2">
                                    {#each TicketStates as ticketState}
                                        <button 
                                            onclick={() => handleStatusClick(ticketState.status, ticketState.color)}
                                            class="px-3 py-1 text-sm font-bold border rounded-md transition-colors {selectedStatus === ticketState.status ? colorClasses[ticketState.color].selected : colorClasses[ticketState.color].normal}"
                                        >
                                            {ticketState.status}
                                        </button>
                                    {/each}
                                </div>
                            </div>
                            <div class="flex items-end space-x-3 pb-1">
                                <div class="flex-1 relative">
                                    <div class="flex-row items-center space-y-4">
                                        <div class="flex items-center space-x-2">
                                            <input type="text" bind:value={statusUpdate.summary} placeholder="Type tactical summary for your thread update..." class="w-full bg-gray-100 border-gray-200 border rounded-lg pl-4 pr-20 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                        </div>
                                        <div class="flex items-center space-x-2">
                                            <textarea bind:value={statusUpdate.description} placeholder="Add details about your update here..." class="w-full h-32 bg-gray-100 border-gray-200 border rounded-lg pl-4 pr-20 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                                        </div>
                                    </div>
                                </div>
                                <button onclick={() => addUpdate(statusUpdate)} class="flex items-center justify-center space-x-2 bg-gray-800 text-white font-medium px-6 py-3 rounded-lg hover:bg-gray-900">
                                    <span>Send update</span>
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
                                </button>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- Right Column -->
                <div class="space-y-8">
                    <!-- Thread Lifecycle -->
                    <section class="border-gray-200 border p-4 rounded-sm">
                        <h2 class="text-lg font-semibold text-gray-900 mb-3">Thread Lifecycle</h2>
                        <div class="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-sm font-medium text-gray-700">Started</span>
                                <span class="text-sm text-gray-500">12 days ago</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-1.5">
                                <div class="bg-blue-600 h-1.5 rounded-full" style="width: 75%"></div>
                            </div>
                             <div class="flex justify-between items-center">
                                <span class="text-sm font-medium text-gray-700">Total Duration</span>
                                <span class="text-sm text-gray-500">284 hours active</span>
                            </div>
                        </div>
                    </section>

                    <!-- Key Decisions -->
                    <section class="border-gray-200 border p-4 rounded-sm">
                        <div class="flex justify-between items-center mb-3">
                            <img src={gavel} alt="gavel icon" class="w-8 bg-white" />
                            <h2 class="text-lg font-semibold text-gray-900">Key Decisions</h2>
                            <span class="text-sm font-medium bg-gray-200 px-2 py-1 rounded-md">3 TOTAL</span>
                        </div>
                        <div class="space-y-3">
                            {#each keyDecisions as decision}
                                <div class="flex items-start space-x-3 text-sm">
                                    <div class="w-4 h-4 mt-0.5 bg-blue-600 rounded-sm flex items-center justify-center flex-shrink-0">
                                        <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
                                    </div>
                                    <div>
                                        <p class="font-medium text-gray-800">{decision.title}</p>
                                        <p class="text-xs text-gray-500">Confirmed by {decision.user} • {decision.time}</p>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    </section>

                    <!-- Blockers & Risks -->
                     <section class="border-gray-200 border p-4 rounded-sm">
                        <div class="flex justify-between items-center mb-3">
                            <h2 class="text-lg font-semibold text-gray-900">Blockers & Risks</h2>
                             {#if blockersAndRisks.filter(b => b.active).length > 0}
                                <span class="text-sm font-medium bg-red-100 text-red-700 px-2 py-1 rounded-md">{blockersAndRisks.filter(b => b.active).length} ACTIVE</span>
                             {/if}
                        </div>
                        <div class="space-y-3">
                            {#each blockersAndRisks as item}
                                <div class="flex items-start space-x-3 text-sm p-3 rounded-md {item.active ? 'bg-red-50 border border-red-200' : ''}">
                                    <div class="w-4 h-4 mt-0.5 text-red-600 flex-shrink-0">
                                        <svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                                    </div>
                                    <div>
                                        <p class="font-medium text-gray-800">{item.title}</p>
                                        <p class="text-xs text-gray-500">{item.details} • {item.time}</p>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    </section>

                     <!-- Originating Sources -->
                    <section class="border-gray-200 border p-4 rounded-sm">
                        <h2 class="text-lg font-semibold text-gray-900 mb-3">Originating Sources</h2>
                        <div class="space-y-4">
                            {#each originatingSources as source}
                                <div class="bg-gray-50 border border-gray-200 rounded-lg p-3">
                                    <p class="text-xs font-semibold uppercase text-gray-500 mb-2">{source.type}</p>
                                    <p class="text-sm text-gray-700 italic mb-3">{source.message}</p>
                                    <div class="flex justify-between items-center">
                                        <span class="text-xs font-mono bg-gray-200 px-2 py-1 rounded-md">{source.source}</span>
                                        <a href="#" class="text-sm font-medium text-blue-600 hover:underline flex items-center">View Full Conversation <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </main>
</AppLayout>
