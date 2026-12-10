
package com.example.ithape_enterprises.service;

import com.example.ithape_enterprises.dto.AddressRequest;
import com.example.ithape_enterprises.dto.AddressResponse;
import com.example.ithape_enterprises.entity.Address;
import com.example.ithape_enterprises.entity.User;
import com.example.ithape_enterprises.repository.AddressRepository;
import com.example.ithape_enterprises.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AddressService {

    private final AddressRepository addressRepository;
    private final UserRepository userRepository;

    public AddressService(
            AddressRepository addressRepository,
            UserRepository userRepository) {
        this.addressRepository = addressRepository;
        this.userRepository = userRepository;
    }

    private User getUser(String mobileNumber) {
        return userRepository.findActiveUserByMobileNumber(mobileNumber)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Active user not found"));
    }

    private Address getAddress(Long id, Long userId) {
        return addressRepository.findByIdAndUser_Id(id, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Address not found"));
    }

    private void copyRequest(AddressRequest request, Address address) {
        address.setLabel(request.getLabel());
        address.setRecipientName(request.getRecipientName());
        address.setMobileNumber(request.getMobileNumber());
        address.setAddressLine(request.getAddressLine());
        address.setLandmark(request.getLandmark());
        address.setCity(request.getCity());
        address.setState(request.getState());
        address.setPincode(request.getPincode());
        address.setCountry(request.getCountry());
    }

    private void clearDefault(Long userId) {
        List<Address> addresses = addressRepository.findAllByUser_IdOrderByCreatedAtDesc(userId);

        for (Address address : addresses) {
            address.setDefault(false);
        }

        addressRepository.saveAll(addresses);
    }

    // 1. Add address
    @Transactional
    public AddressResponse addAddress(
            String mobileNumber, AddressRequest request) {

        User user = getUser(mobileNumber);

        List<Address> existing = addressRepository.findAllByUser_IdOrderByCreatedAtDesc(
                user.getId());

        Address address = new Address();
        address.setUser(user);
        copyRequest(request, address);

        boolean makeDefault = request.isDefault() || existing.isEmpty();

        if (makeDefault) {
            clearDefault(user.getId());
        }

        address.setDefault(makeDefault);

        return new AddressResponse(addressRepository.save(address));
    }

    // 2. Get all addresses
    @Transactional(readOnly = true)
    public List<AddressResponse> getAllAddresses(String mobileNumber) {

        User user = getUser(mobileNumber);

        return addressRepository
                .findAllByUser_IdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(AddressResponse::new)
                .toList();
    }

    // 3. Get address by ID
    @Transactional(readOnly = true)
    public AddressResponse getAddressById(
            String mobileNumber, Long addressId) {

        User user = getUser(mobileNumber);
        Address address = getAddress(addressId, user.getId());

        return new AddressResponse(address);
    }

    // 4. Update address
    @Transactional
    public AddressResponse updateAddress(
            String mobileNumber,
            Long addressId,
            AddressRequest request) {

        User user = getUser(mobileNumber);
        Address address = getAddress(addressId, user.getId());

        boolean wasDefault = address.isDefault();

        copyRequest(request, address);

        if (request.isDefault()) {
            clearDefault(user.getId());
            address.setDefault(true);
        } else {
            // Preserve the default if this address was already default.
            address.setDefault(wasDefault);
        }

        return new AddressResponse(addressRepository.save(address));
    }

    // 5. Delete address
    @Transactional
    public void deleteAddress(String mobileNumber, Long addressId) {

        User user = getUser(mobileNumber);
        Address address = getAddress(addressId, user.getId());

        boolean wasDefault = address.isDefault();

        addressRepository.delete(address);

        if (wasDefault) {
            List<Address> remaining = addressRepository.findAllByUser_IdOrderByCreatedAtDesc(
                    user.getId());

            if (!remaining.isEmpty()) {
                Address newDefault = remaining.get(0);
                newDefault.setDefault(true);
                addressRepository.save(newDefault);
            }
        }
    }

    // 6. Set default address
    @Transactional
    public AddressResponse setDefaultAddress(
            String mobileNumber, Long addressId) {

        User user = getUser(mobileNumber);
        Address selected = getAddress(addressId, user.getId());

        clearDefault(user.getId());

        selected.setDefault(true);

        return new AddressResponse(addressRepository.save(selected));
    }
}
