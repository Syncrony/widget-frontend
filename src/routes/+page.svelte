<script lang="ts">
	// Home page - template
</script>

<div class="container mx-auto p-8 max-w-4xl">
	<div class="text-center">
		<h1 class="text-4xl font-bold mb-4">Widget Platform</h1>
		<p class="text-gray-600 mb-8">A template for building embeddable widgets</p>

		<div class="bg-gray-50 p-6 rounded-lg text-left">
			<h2 class="text-2xl font-semibold mb-4">Getting Started</h2>

			<div class="space-y-4">
				<div>
					<h3 class="text-lg font-medium mb-2">Widget URL Pattern</h3>
					<code class="block bg-white p-3 rounded border">
						/widgets/[type]/[id]?token=&lt;your-token&gt;
					</code>
				</div>

				<div>
					<h3 class="text-lg font-medium mb-2">Example</h3>
					<code class="block bg-white p-3 rounded border text-sm">
						/widgets/dashboard/12345?token=test-token-123
					</code>
				</div>

				<div>
					<h3 class="text-lg font-medium mb-2">Next Steps</h3>
					<ul class="list-disc list-inside space-y-2 text-gray-700">
						<li>Create widget routes in <code>src/routes/widgets/[type]/[id]/</code></li>
						<li>Add your widget-specific UI components</li>
						<li>Configure backend endpoints for your widget types</li>
						<li>Customize the styling to match your brand</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>
