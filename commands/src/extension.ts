// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";

async function updateDiagnostics(
  document: vscode.TextDocument,
  collection: vscode.DiagnosticCollection,
): Promise<void> {
  if (document.languageId !== "commands") {
    return;
  }

  try {
    const { cmdValidate } = await import("./cmdValidate.mjs");
    const result = await cmdValidate(document.getText(), document.uri.fsPath);

    const diagnostics: vscode.Diagnostic[] = [];
    if (result.errors && result.errors.length > 0) {
      for (const err of result.errors) {
        const match = err.match(/^(.+?):(\d+):(\d+)\s+"(?:error:\s+)?(.*)"$/);
        if (match) {
          const line = Math.max(0, parseInt(match[2], 10) - 1);
          const col = Math.max(0, parseInt(match[3], 10) - 1);
          const msg = match[4];

          const range = new vscode.Range(
            new vscode.Position(line, col),
            new vscode.Position(line, col + 1),
          );
          const diagnostic = new vscode.Diagnostic(
            range,
            msg,
            vscode.DiagnosticSeverity.Error,
          );
          diagnostics.push(diagnostic);
        }
      }
    }

    collection.set(document.uri, diagnostics);
  } catch (e) {
    console.error("Failed to validate document:", e);
  }
}

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log('Congratulations, your extension "commands" is now active!');

  const diagnosticCollection =
    vscode.languages.createDiagnosticCollection("commands");
  context.subscriptions.push(diagnosticCollection);

  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument((e) => {
      updateDiagnostics(e.document, diagnosticCollection);
    }),
  );

  context.subscriptions.push(
    vscode.workspace.onDidOpenTextDocument((doc) => {
      updateDiagnostics(doc, diagnosticCollection);
    }),
  );

  context.subscriptions.push(
    vscode.workspace.onDidCloseTextDocument((doc) => {
      diagnosticCollection.delete(doc.uri);
    }),
  );

  if (vscode.window.activeTextEditor) {
    updateDiagnostics(
      vscode.window.activeTextEditor.document,
      diagnosticCollection,
    );
  }

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  const disposable = vscode.commands.registerCommand(
    "commands.helloWorld",
    () => {
      // The code you place here will be executed every time your command is executed
      // Display a message box to the user
      vscode.window.showInformationMessage(
        "Hello World from extension_blatt10!",
      );
    },
  );

  context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
