import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyContainerDetails, isMaxwellServiceRequest, prepareContainerDetails } from '../src/lib/maxwell-inquiry.js';

test('the container-specific fields are only shown for Maxwell service requests', () => {
  assert.equal(isMaxwellServiceRequest('Maxwell Excel', 'Maxwell Container Service'), true);
  assert.equal(isMaxwellServiceRequest('Maxwell Excel', 'Supply Chain or Analytics Collaboration'), false);
  assert.equal(isMaxwellServiceRequest('Authority Engine', 'Maxwell Container Service'), false);
});

test('a complete request is normalized for Formspree delivery', () => {
  assert.deepEqual(prepareContainerDetails({
    ...emptyContainerDetails,
    operation: 'Unstuffing',
    containerSize: '40ft',
    quantity: '3',
    jobLocation: ' Tuas, Singapore ',
    preferredDate: '2026-12-04',
    handlingRequirements: ' Palletised cartons ',
  }), {
    container_operation: 'Unstuffing',
    container_size: '40ft',
    container_quantity: 3,
    job_location: 'Tuas, Singapore',
    preferred_date: '2026-12-04',
    handling_requirements: 'Palletised cartons',
  });
});

test('optional timing and handling notes are clearly marked as pending', () => {
  const result = prepareContainerDetails({ ...emptyContainerDetails, operation: 'Stuffing', containerSize: '20ft', jobLocation: 'Jurong' });
  assert.equal(result.container_quantity, 1);
  assert.equal(result.preferred_date, 'To be confirmed');
  assert.equal(result.handling_requirements, 'To be discussed');
});

test('incomplete or invalid requests are rejected before transmission', () => {
  const valid = { ...emptyContainerDetails, operation: 'Stuffing', containerSize: '20ft', jobLocation: 'Singapore' };
  for (const [field, value] of [['operation', ''], ['containerSize', '45ft'], ['quantity', '0'], ['quantity', '1.5'], ['quantity', '1000'], ['jobLocation', '  ']]) {
    assert.throws(() => prepareContainerDetails({ ...valid, [field]: value }), /Please|Enter/);
  }
});
