<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { TicketStates } from '$lib';

	let { isOpen = false } = $props();

	let owners: string[] = $state([]);
	let currentOwner = $state('');

	function handleOwnerInput(e: KeyboardEvent) {
		if (e.key === 'Enter' && currentOwner.trim() !== '') {
			e.preventDefault();
			if (!owners.includes(currentOwner.trim())) {
				owners = [...owners, currentOwner.trim()];
			}
			currentOwner = '';
		} else if (e.key === 'Backspace' && currentOwner === '' && owners.length > 0) {
			owners = owners.slice(0, -1);
		}
	}

	function removeOwner(ownerToRemove: string) {
		owners = owners.filter(owner => owner !== ownerToRemove);
	}

	const dispatch = createEventDispatcher();

	function closeModal() {
		dispatch('close');
	}

	// Handle keyboard Escape key to close
	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			closeModal();
		}
	}
</script>

{#if isOpen}
<!--<svelte:window on:keydown={handleKeydown} />-->

<!-- Modal Panel -->
<div class="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white shadow-xl z-50 flex flex-col">
    <!-- Header -->
    <header class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-start">
            <div>
                <h2 class="text-xl font-bold text-gray-900">Create New Thread</h2>
                <p class="text-sm text-gray-600 mt-1">Add any info you would like to track here</p>
            </div>
            <button onclick={closeModal} class="p-1 text-gray-400 hover:text-gray-700 rounded-md">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
    </header>

    <!-- Form Content -->
    <div class="flex-1 overflow-y-auto p-6 space-y-6">
        <div class="space-y-2">
            <label for="incident-title" class="flex justify-between text-sm font-medium text-gray-700">
                <span>THREAD SUMMARY</span>
                <span class="text-red-600 font-semibold">REQUIRED</span>
            </label>
            <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>
                </div>
                <input type="text" id="incident-title" placeholder="e.g. Flaky Checkout E2E on Safari" class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
                <label for="thread-type" class="text-sm font-medium text-gray-700">THREAD TYPE</label>
                <select id="thread-type" class="w-full py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Task</option>
									<option>Blocker</option>
									<option>Incident</option>
									<option>Investigation</option>
                </select>
            </div>
            <div class="space-y-2">
                <label for="state" class="text-sm font-medium text-gray-700">STATE</label>
                <div class="relative">
                    <select id="state" class="w-full appearance-none pr-10 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
											{#each TicketStates as ticketStatus}
												<option>{ticketStatus.status}</option>
											{/each}
                    </select>
                     <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>
        </div>

        <div class="space-y-2">
            <label for="owner-input" class="text-sm font-medium text-gray-700">OWNER / ASSIGNEE</label>
            <div class="w-full flex items-center flex-wrap gap-2 p-2 border border-gray-300 rounded-md focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500">
                {#each owners as owner}
                    <div class="flex items-center gap-1.5 bg-gray-800 text-white text-sm font-medium px-2 py-1 rounded-md">
                        <span>{owner}</span>
                        <button type="button" onclick={() => removeOwner(owner)} class="text-gray-300 hover:text-white">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                {/each}
                <div class="relative flex-1">
                    <div class="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
                        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    </div>
                    <input
                        type="text"
                        id="owner-input"
                        bind:value={currentOwner}
                        onkeydown={handleOwnerInput}
                        placeholder={owners.length === 0 ? "Add owner..." : ""}
                        class="min-w-30 w-full bg-transparent p-1 pl-8 focus:outline-none border-none focus:ring-0"
                    >
                </div>
            </div>
        </div>

        <div class="space-y-2">
            <label for="description" class="text-sm font-medium text-gray-700">DESCRIPTION</label>
            <textarea id="description" rows="4" placeholder="Define the problem scope, symptoms, and impact..." class="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
        </div>

         <div class="space-y-2">
            <label for="chat-link" class="text-sm font-medium text-gray-700">CHAT LINK (SLACK / TEAMS)</label>
            <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-4 4v-4z"></path></svg>
                </div>
                <input type="text" id="chat-link" placeholder="https://slack.com/archives/..." class="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="p-6 border-t border-gray-200 bg-gray-50">
        <div class="flex justify-end space-x-3">
            <button onclick={closeModal} class="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100">
                Cancel
            </button>
            <button class="flex items-center justify-center space-x-2 bg-gray-800 text-white font-medium px-6 py-2.5 rounded-md hover:bg-gray-900">
                <span>Create Thread</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7"></path></svg>
            </button>
        </div>
    </footer>
</div>
{/if}
