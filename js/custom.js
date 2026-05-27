document.addEventListener("DOMContentLoaded", () => {
    'use strict';

    const signalEntryForm = document.getElementById('signalEntryForm');
    const trackIdentity = document.getElementById('trackIdentity');
    const fretboardMode = document.getElementById('fretboardMode');
    const dspSettings = document.getElementById('dspSettings');
    const telemetryGridContainer = document.getElementById('telemetryGridContainer');
    const emptyLogState = document.getElementById('emptyLogState');

    if (signalEntryForm && telemetryGridContainer && emptyLogState) {
        signalEntryForm.addEventListener('submit', (event) => {
            event.preventDefault();

            if (!signalEntryForm.checkValidity()) {
                event.stopPropagation();
                signalEntryForm.classList.add('was-validated');
                return;
            }

            const cardWrapper = document.createElement('div');
            cardWrapper.className = 'col-12';

            const internalCard = document.createElement('article');
            internalCard.className = 'dynamic-append-card';

            const titleNode = document.createElement('h4');
            titleNode.className = 'mb-1 text-truncate';
            titleNode.textContent = trackIdentity.value.trim();

            const parameterLabel = document.createElement('div');
            parameterLabel.className = 'card-num-node mb-3';
            parameterLabel.textContent = `MODE MATRIX // ${fretboardMode.value.toUpperCase()}`;

            const dspDescription = document.createElement('p');
            dspDescription.className = 'card-text-node mb-4';
            dspDescription.textContent = dspSettings.value.trim();

            const actionContainer = document.createElement('div');
            actionContainer.className = 'd-flex gap-2 justify-content-end';

            const toggleStatusBtn = document.createElement('button');
            toggleStatusBtn.type = 'button';
            toggleStatusBtn.className = 'btn btn-action-trigger';
            toggleStatusBtn.textContent = 'Toggle Status';

            const deleteRecordBtn = document.createElement('button');
            deleteRecordBtn.type = 'button';
            deleteRecordBtn.className = 'btn btn-action-trigger delete-node';
            deleteRecordBtn.textContent = 'Purge Log';

            toggleStatusBtn.addEventListener('click', () => {
                internalCard.classList.toggle('dimmed-completed');
            });

            deleteRecordBtn.addEventListener('click', () => {
                telemetryGridContainer.removeChild(cardWrapper);
                if (telemetryGridContainer.children.length === 0) {
                    telemetryGridContainer.classList.add('d-none');
                    emptyLogState.classList.remove('d-none');
                }
            });

            actionContainer.appendChild(toggleStatusBtn);
            actionContainer.appendChild(deleteRecordBtn);

            internalCard.appendChild(parameterLabel);
            internalCard.appendChild(titleNode);
            internalCard.appendChild(dspDescription);
            internalCard.appendChild(actionContainer);

            cardWrapper.appendChild(internalCard);
            telemetryGridContainer.appendChild(cardWrapper);

            emptyLogState.classList.add('d-none');
            telemetryGridContainer.classList.remove('d-none');

            signalEntryForm.reset();
            signalEntryForm.classList.remove('was-validated');
        }, false);
    }
});