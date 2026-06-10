// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {

	interface ITicketStates {
		status: string,
		color: string
	}

	interface IThreadUpdate {
		type: string,
		color: string
		summary: string,
		description: string,
	}
}

export {};
