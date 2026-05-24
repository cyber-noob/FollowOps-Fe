<script lang="ts">
	// Sidebar navigation items
	import SideNavBar from '../../../components/SideNavBar.svelte';

	const sidebarNav = [
		{ name: 'All Projects', href: '#', icon: 'M4 6h16v12H4z', active: false },
		{ name: 'Open Threads', href: '#', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16h6', active: true },
		{ name: 'Risks', href: '#', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', active: false },
		{ name: 'Decisions', href: '#', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', active: false },
		{ name: 'Timeline', href: '#', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', active: false },
	];

	const sidebarBottomNav = [
		{ name: 'Settings', href: '#', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z', active: false },
		{ name: 'Profile', href: '#', icon: 'M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z', active: false },
	];
</script>

<div class="bg-white text-gray-800 font-sans flex min-h-screen">
	<!-- Sidebar -->
	<SideNavBar />

	<div class="flex-1 flex flex-col">
		<slot />
	</div>
</div>
