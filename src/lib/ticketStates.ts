interface TicketStates {
	status: string,
	color: string
}

export const ticketStates: TicketStates[] = [
	{
		status: 'ACTIVE',
		color: 'blue'
	},
	{
		status: 'WAITING',
		color: 'yellow'
	},
	{
		status: 'BLOCKED',
		color: 'red'
	},
	{
		status: 'MONITORING',
		color: 'orange'
	},
	{
		status: 'RESOLVED',
		color: 'green'
	}
]