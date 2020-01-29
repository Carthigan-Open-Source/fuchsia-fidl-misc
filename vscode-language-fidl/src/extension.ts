'use strict';

import * as vscode from 'vscode';
import FidlFormattingEditProvider from './formatter';

export function activate(_context: vscode.ExtensionContext) {
    if (vscode.workspace.getConfiguration('fidl.format').get('enable')) {
        vscode.languages.registerDocumentFormattingEditProvider(
            { language: 'fidl' },
            new FidlFormattingEditProvider());
    }
}