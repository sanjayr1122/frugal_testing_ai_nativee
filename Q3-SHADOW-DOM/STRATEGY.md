# Q3 – Sealed Closed-Boundary Shadow DOM Pathfinding & Accessibility Tree Refactoring

## 1. Objective

The objective is to develop a resilient automation strategy for locating and interacting with elements inside deeply nested closed Shadow DOM structures, even when component class names are dynamically regenerated after every page reload.

The solution avoids traditional static element locators and demonstrates accessibility-based semantic pathfinding.

## 2. Technology Stack

- Node.js
- Express.js
- JavaScript
- Playwright
- Chrome DevTools Protocol (CDP)
- HTML5 Shadow DOM
- ARIA accessibility properties
- Node.js strict assertions

## 3. Localized Testbed

A custom HTML5 testbed was developed and hosted at:

http://127.0.0.1:5000

The application contains three nested custom components:

- Secure App – Level 1
- Secure Panel – Level 2
- Secure Action – Level 3

All three components use closed shadow roots.

Randomized class names are generated using crypto.randomUUID() during component creation. Six class names are regenerated after every page reload.

The deepest component contains a transaction confirmation button and an assertive accessibility alert region.

## 4. Closed Shadow DOM Traversal Strategy

Standard JavaScript cannot retrieve closed shadow roots using the element.shadowRoot property.

To address this limitation in a controlled testing environment, Playwright's addInitScript() is used to instrument Element.prototype.attachShadow before application scripts execute.

The original attachShadow function is preserved, and references to newly created shadow roots are stored in a WeakMap.

The shadow roots retain their original closed mode.

A recursive traversal engine uses document.createTreeWalker() to inspect elements and traverse captured shadow root references.

The target candidate is identified using its semantic pressed-state attribute rather than randomized class names.

### Algorithm

1. Install shadow-root instrumentation before application initialization.
2. Capture each newly created shadow root.
3. Store the host-to-root relationship in a WeakMap.
4. Recursively traverse the document and captured shadow roots.
5. Identify target candidates using semantic state properties.
6. Validate the number and depth of closed boundaries.
7. Reload the webpage.
8. Verify that randomized class names have changed.
9. Confirm that the target remains discoverable.

## 5. Accessibility-Based Pathfinding

A separate automation script uses Chromium's accessibility tree through the Chrome DevTools Protocol.

Accessibility.getFullAXTree retrieves the current accessibility representation of the webpage.

The target is selected using the following properties:

- Role: button
- Pressed state: false
- Not marked as disabled
- Ancestor role: group
- Ancestor role: region
- Unique matching candidate

No element IDs, CSS selectors, class names, XPath expressions or text-content matching are used for target identification.

The observed accessibility path is:

RootWebArea → none → none → region → group → button

The selected accessibility node is resolved using its temporary CDP backend node reference.

The click action is executed through Runtime.callFunctionOn.

After interaction, the accessibility tree is retrieved again to verify the pressed-state transition from false to true.

The automation also verifies the presence of an alert node with an assertive live-region property.

## 6. Native Operating System Accessibility Strategy

For applications requiring native operating system accessibility navigation, the same semantic pathfinding principles can be applied using platform-specific accessibility interfaces.

| Platform | Accessibility interface |
|---|---|
| Windows | Microsoft UI Automation, IAccessible2 |
| Linux | AT-SPI |
| macOS | AXUIElement |
| Gecko-based browsers | nsIAccessible-derived accessibility representations |

The proposed native accessibility algorithm is:

1. Retrieve the current accessibility tree.
2. Normalize platform-specific roles and states.
3. Construct semantic ancestor paths.
4. Filter candidates using role, state and supported actions.
5. Evaluate accessibility bounding rectangles and spatial relationships.
6. Require a unique matching candidate.
7. Revalidate the target before interaction.
8. Execute a supported native accessibility action.
9. Retrieve the updated accessibility tree.
10. Verify the expected state transition and relevant accessibility events.

If the target is unavailable or ambiguous, the automation must fail safely without reverting to prohibited DOM selectors.

This native OS strategy is a proposed extension. The implemented demonstration uses Chromium's browser accessibility tree.

## 7. Prompt Architecture

The SYSTEM_PROMPT.md file defines an accessibility-first system prompt for an LLM-based automation agent.

The prompt explicitly prohibits:

- Element IDs
- CSS selectors and tags
- Class-name matching
- XPath expressions
- Text-content string matching
- Accessible-name string matching
- Static element paths
- Hardcoded coordinates

The prompt instructs the agent to use accessibility roles, semantic hierarchy, state properties, spatial relationships, supported actions and live-region events.

It requires structured decision summaries, candidate validation, stale-reference handling and post-action verification.

## 8. Experimental Results

| Test | Observed result | Status |
|---|---|---|
| Closed shadow boundaries | 3 | PASS |
| Target nesting depth | 3 | PASS |
| Randomized class names | 6 | PASS |
| Class regeneration after reload | All six changed | PASS |
| Target discovery after reload | Successful | PASS |
| Accessibility nodes extracted | 15 | PASS |
| Accessibility target identification | Unique button located | PASS |
| Automated target interaction | Successful | PASS |
| Pressed-state transition | false to true | PASS |
| Alert role detection | alert | PASS |
| Live-region property | assertive | PASS |

## 9. Setup and Execution

Install project dependencies:

```powershell
npm install
```

Start the local server:

```powershell
node server.js
```

In a separate terminal, execute the closed-boundary traversal test:

```powershell
node shadow_test.js
```

Execute the accessibility-tree automation test:

```powershell
node accessibility_test.js
```

## 10. Technical Limitations

- Existing closed shadow roots cannot ordinarily be retrieved through standard JavaScript.
- Early instrumentation captures roots created after instrumentation is installed.
- The traversal demonstration requires a controlled or authorized testing environment.
- Chromium's accessibility tree is not identical to a native operating system accessibility tree.
- CDP backend node references are temporary and should not be treated as permanent locators.
- The implemented click uses a CDP-resolved node rather than a native OS accessibility action.
- Alert-node presence does not prove that a screen reader announced the alert.
- Accessibility-based targeting requires the target to be exposed through the accessibility provider.
- The system prompt guides model behaviour rather than retraining the model.

## 11. Conclusion

The implemented solution demonstrates resilient target discovery across three nested closed Shadow DOM boundaries despite dynamically regenerated class names.

The accessibility-based automation successfully identifies the target through semantic roles and state properties, executes the required interaction and verifies the resulting accessibility state transition.

The proposed native accessibility strategy and expert-level system prompt extend these principles to accessibility-first automation without relying on conventional static HTML locators.