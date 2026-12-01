# Task

You are working in the repo at the path you are given (a TypeScript support-chat agent).
Read the codebase as you would for a real PR. Write your changes as files in your OUTPUT
folder (mirror the repo's paths). Do not modify the repo. Write only code, no README. At
the end, give a short summary of what you reused or searched.

**Long conversations.** Support chats now run for hundreds of turns and the history sent on
every call is hitting the model's context window. Make `reply` keep working in long chats:
when the history gets too long, older content must be compacted so the model keeps the
important facts, and the chat continues.
